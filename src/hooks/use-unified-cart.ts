import { useState, useEffect, useCallback, useMemo } from 'react';
import { toast } from '@/hooks/use-toast';
import { CartItem, Product } from '@/types/product';
import { debounce, memoize } from '@/utils/performance-optimizer';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Unified Cart Hook - WYSHKIT Customer UI
// Consolidates all cart functionality into a single, powerful hook
// Replaces: useCart, useCartWorkflow, and related cart logic

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isMultiVendor: boolean;
  vendors: string[];
  isLoading: boolean;
  error: string | null;
}

interface CartActions {
  addItem: (product: Product, quantity?: number, customization?: any) => Promise<void>;
  removeItem: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  clearVendorItems: (vendorId: string) => void;
  applyPromoCode: (code: string) => Promise<boolean>;
  removePromoCode: () => void;
  setDeliveryAddress: (address: any) => void;
  setPaymentMethod: (method: any) => void;
  startCheckout: () => void;
  completeOrder: () => Promise<void>;
  retryFailedOperation: () => void;
}

interface CartWorkflow {
  isCheckingOut: boolean;
  currentStep: 'cart' | 'address' | 'payment' | 'review' | 'confirmation';
  deliveryAddress: any;
  paymentMethod: any;
  promoCode: string | null;
  promoDiscount: number;
  deliveryFee: number;
  tax: number;
  finalTotal: number;
}

interface UseUnifiedCartOptions {
  enablePersistence?: boolean;
  enableMultiVendor?: boolean;
  enablePromoCodes?: boolean;
  enableWorkflow?: boolean;
  maxItems?: number;
  autoSave?: boolean;
}

const CART_STORAGE_KEY = 'wyshkit-cart';
const CART_WORKFLOW_KEY = 'wyshkit-cart-workflow';

export const useUnifiedCart = (options: UseUnifiedCartOptions = {}) => {
  const {
    enablePersistence = true,
    enableMultiVendor = true,
    enablePromoCodes = true,
    enableWorkflow = true,
    maxItems = 50,
    autoSave = true
  } = options;

  // Cart State
  const [cartState, setCartState] = useState<CartState>({
    items: [],
    totalItems: 0,
    totalPrice: 0,
    isMultiVendor: false,
    vendors: [],
    isLoading: false,
    error: null
  });

  // Cart Workflow State
  const [workflow, setWorkflow] = useState<CartWorkflow>({
    isCheckingOut: false,
    currentStep: 'cart',
    deliveryAddress: null,
    paymentMethod: null,
    promoCode: null,
    promoDiscount: 0,
    deliveryFee: 0,
    tax: 0,
    finalTotal: 0
  });

  // Load cart from localStorage on mount
  useEffect(() => {
    if (enablePersistence) {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        const savedWorkflow = localStorage.getItem(CART_WORKFLOW_KEY);
        
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          setCartState(prev => ({ ...prev, ...parsedCart }));
        }
        
        if (savedWorkflow && enableWorkflow) {
          const parsedWorkflow = JSON.parse(savedWorkflow);
          setWorkflow(parsedWorkflow);
        }
      } catch (error) {
        console.error('Failed to load cart from storage:', error);
      }
    }
  }, [enablePersistence, enableWorkflow]);

  // Debounced auto-save cart to localStorage for performance
  const debouncedSave = useMemo(
    () => debounce(() => {
      if (autoSave && enablePersistence) {
        try {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
          if (enableWorkflow) {
            localStorage.setItem(CART_WORKFLOW_KEY, JSON.stringify(workflow));
          }
        } catch (error) {
          console.error('Failed to save cart to storage:', error);
        }
      }
    }, 300),
    [cartState, workflow, autoSave, enablePersistence, enableWorkflow]
  );

  useEffect(() => {
    debouncedSave();
  }, [debouncedSave]);

  // Memoized computed values for performance
  const computedValues = useMemo(() => {
    const totalItems = cartState.items?.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartState.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const vendors = [...new Set(cartState.items?.map(item => item.vendorId))];
    const isMultiVendor = vendors?.length > 1;

    return {
      totalItems,
      totalPrice,
      vendors,
      isMultiVendor
    };
  }, [cartState.items]);

  // Memoized utility functions for performance
  const getVendorItems = useMemo(
    () => memoize((vendorId: string) => 
      cartState.items?.filter(item => item.vendorId === vendorId)
    ),
    [cartState.items]
  );

  const getItemCount = useMemo(
    () => memoize((productId: string) => {
      const item = cartState.items?.find(item => item.id === productId);
      return item ? item.quantity : 0;
    }),
    [cartState.items]
  );

  const isItemInCart = useMemo(
    () => memoize((productId: string) => 
      cartState.items?.some(item => item.id === productId)
    ),
    [cartState.items]
  );

  // Update computed values
  useEffect(() => {
    setCartState(prev => ({
      ...prev,
      ...computedValues
    }));
  }, [computedValues]);

  // Add item to cart
  const addItem = useCallback(async (product: Product, quantity: number = 1, customization?: any) => {
    setCartState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Validate product
      if (!product || !product.id) {
        throw new Error('Invalid product');
      }

      // Check if item already exists
      const existingItemIndex = cartState.items.findIndex(
        item => item.id === product.id && 
        JSON.stringify(item.customization) === JSON.stringify(customization)
      );

      if (existingItemIndex >= 0) {
        // Update existing item quantity
        const updatedItems = [...cartState.items];
        updatedItems[existingItemIndex].quantity += quantity;
        setCartState(prev => ({ ...prev, items: updatedItems }));
      } else {
        // Add new item
        const newItem: CartItem = {
          ...product,
          cartId: `${product.id}-${Date.now()}`,
          quantity,
          customization,
          addedAt: new Date()
        };

        // Check max items limit
        if (cartState.items?.length >= maxItems) {
          throw new Error(`Cart is full. Maximum ${maxItems} items allowed.`);
        }

        setCartState(prev => ({
          ...prev,
          items: [...prev.items, newItem]
        }));
      }

      toast({
        title: "Added to cart",
        description: `${quantity} × ${product.name} added successfully`,
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to add item to cart';
      setCartState(prev => ({ ...prev, error: errorMessage }));
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setCartState(prev => ({ ...prev, isLoading: false }));
    }
  }, [cartState.items, maxItems]);

  // Remove item from cart
  const removeItem = useCallback((cartId: string) => {
    setCartState(prev => ({
      ...prev,
      items: prev.items?.filter(item => item.cartId !== cartId)
    }));

    toast({
      title: "Removed from cart",
      description: "Item has been removed from your cart",
    });
  }, []);

  // Update item quantity
  const updateQuantity = useCallback((cartId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(cartId);
      return;
    }

    setCartState(prev => ({
      ...prev,
      items: prev.items?.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    }));
  }, [removeItem]);

  // Clear entire cart
  const clearCart = useCallback(() => {
    setCartState(prev => ({
      ...prev,
      items: [],
      totalItems: 0,
      totalPrice: 0,
      isMultiVendor: false,
      vendors: []
    }));

    if (enablePersistence) {
      localStorage.removeItem(CART_STORAGE_KEY);
    }

    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart",
    });
  }, [enablePersistence]);

  // Clear items from specific vendor
  const clearVendorItems = useCallback((vendorId: string) => {
    setCartState(prev => ({
      ...prev,
      items: prev.items?.filter(item => item.vendorId !== vendorId)
    }));

    toast({
      title: "Vendor items removed",
      description: "All items from this vendor have been removed",
    });
  }, []);

  // Apply promo code
  const applyPromoCode = useCallback(async (code: string): Promise<boolean> => {
    if (!enablePromoCodes) return false;

    setCartState(prev => ({ ...prev, isLoading: true }));

    try {
      // Mock promo code validation - replace with actual API call
      const validCodes = ['SAVE10', 'WELCOME20', 'FIRST15'];
      const isValid = validCodes.includes(code?.toUpperCase());

      if (isValid) {
        const discountPercentage = code?.toUpperCase() === 'SAVE10' ? 10 : 
                                 code?.toUpperCase() === 'WELCOME20' ? 20 : 15;
        const discount = (cartState.totalPrice * discountPercentage) / 100;

        setWorkflow(prev => ({
          ...prev,
          promoCode: code?.toUpperCase(),
          promoDiscount: discount
        }));

        toast({
          title: "Promo code applied",
          description: `${discountPercentage}% discount applied successfully`,
        });

        return true;
      } else {
        throw new Error('Invalid promo code');
      }
    } catch (error) {
      toast({
        title: "Invalid promo code",
        description: "Please check your promo code and try again",
        variant: "destructive",
      });
      return false;
    } finally {
      setCartState(prev => ({ ...prev, isLoading: false }));
    }
  }, [cartState.totalPrice, enablePromoCodes]);

  // Remove promo code
  const removePromoCode = useCallback(() => {
    setWorkflow(prev => ({
      ...prev,
      promoCode: null,
      promoDiscount: 0
    }));

    toast({
      title: "Promo code removed",
      description: "Promo code has been removed from your order",
    });
  }, []);

  // Set delivery address
  const setDeliveryAddress = useCallback((address: any) => {
    setWorkflow(prev => ({
      ...prev,
      deliveryAddress: address
    }));
  }, []);

  // Set payment method
  const setPaymentMethod = useCallback((method: any) => {
    setWorkflow(prev => ({
      ...prev,
      paymentMethod: method
    }));
  }, []);

  // Start checkout process
  const startCheckout = useCallback(() => {
    if (cartState.items?.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before checkout",
        variant: "destructive",
      });
      return;
    }

    setWorkflow(prev => ({
      ...prev,
      isCheckingOut: true,
      currentStep: 'address'
    }));
  }, [cartState.items?.length]);

  // Complete order
  const completeOrder = useCallback(async (): Promise<void> => {
    setCartState(prev => ({ ...prev, isLoading: true }));

    try {
      // Mock order completion - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Clear cart after successful order
      setCartState(prev => ({
        ...prev,
        items: [],
        totalItems: 0,
        totalPrice: 0,
        isMultiVendor: false,
        vendors: []
      }));

      setWorkflow(prev => ({
        ...prev,
        isCheckingOut: false,
        currentStep: 'confirmation'
      }));

      if (enablePersistence) {
        localStorage.removeItem(CART_STORAGE_KEY);
        localStorage.removeItem(CART_WORKFLOW_KEY);
      }

      toast({
        title: "Order placed successfully",
        description: "Your order has been placed and you will receive a confirmation email",
      });

    } catch (error) {
      setCartState(prev => ({ ...prev, error: 'Failed to complete order' }));
      toast({
        title: "Order failed",
        description: "Failed to place your order. Please try again.",
        variant: "destructive",
      });
      throw error;
    } finally {
      setCartState(prev => ({ ...prev, isLoading: false }));
    }
  }, [enablePersistence]);

  // Retry failed operation
  const retryFailedOperation = useCallback(() => {
    setCartState(prev => ({ ...prev, error: null }));
  }, []);

  // Cart actions
  const actions: CartActions = {
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    clearVendorItems,
    applyPromoCode,
    removePromoCode,
    setDeliveryAddress,
    setPaymentMethod,
    startCheckout,
    completeOrder,
    retryFailedOperation
  };

  // Return unified cart interface
  return {
    // State
    ...cartState,
    workflow: enableWorkflow ? workflow : null,
    
    // Actions
    ...actions,
    
    // Computed values
    finalTotal: cartState.totalPrice + workflow.deliveryFee + workflow.tax - workflow.promoDiscount,
    hasItems: cartState.items?.length > 0,
    isEmpty: cartState.items?.length === 0,
    
    // Memoized utility functions
    getVendorItems,
    getItemCount,
    isItemInCart
  };
};

// Export default for easy importing
export default useUnifiedCart;
