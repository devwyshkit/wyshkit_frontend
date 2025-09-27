import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  X, 
  Tag,
  Truck,
  CreditCard,
  MapPin,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUnifiedCart } from '@/hooks/use-unified-cart';
import { CartItem } from '@/types/product';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Unified Cart Component - WYSHKIT Customer UI
// Consolidates all cart functionality into a single, powerful component
// Replaces: Cart, MultiVendorCart, FloatingCart, and related components

interface UnifiedCartProps {
  variant?: 'floating' | 'full' | 'sidebar' | 'modal';
  showCheckout?: boolean;
  showPromoCodes?: boolean;
  showVendorGrouping?: boolean;
  className?: string;
  onCheckout?: () => void;
  onClose?: () => void;
}

export const UnifiedCart = ({
  variant = 'floating',
  showCheckout = true,
  showPromoCodes = true,
  showVendorGrouping = true,
  className,
  onCheckout,
  onClose
}: UnifiedCartProps) => {
  const {
    items,
    totalItems,
    totalPrice,
    isMultiVendor,
    vendors,
    isLoading,
    error,
    workflow,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    clearVendorItems,
    applyPromoCode,
    removePromoCode,
    startCheckout,
    finalTotal,
    hasItems,
    isEmpty,
    getVendorItems
  } = useUnifiedCart({
    enablePersistence: true,
    enableMultiVendor: true,
    enablePromoCodes: true,
    enableWorkflow: true
  });

  const [promoCode, setPromoCode] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  // Handle promo code application
  const handleApplyPromo = async () => {
    if (!promoCode?.trim()) return;
    
    setIsApplyingPromo(true);
    try {
      const success = await applyPromoCode(promoCode);
      if (success) {
        setPromoCode('');
      }
    } finally {
      setIsApplyingPromo(false);
    }
  };

  // Get cart classes based on variant
  const getCartClasses = () => {
    const baseClasses = "bg-background border border-border rounded-lg shadow-lg";
    const variantClasses = {
      floating: "fixed bottom-4 right-4 w-80 max-h-96 z-50",
      full: "w-full max-w-4xl mx-auto",
      sidebar: "w-80 h-full",
      modal: "w-full max-w-2xl mx-auto"
    };
    return cn(baseClasses, variantClasses[variant], className);
  };

  // Render cart item
  const renderCartItem = (item: CartItem) => (
    <div key={item.cartId} className="flex items-center gap-3 p-3 border-b border-border/50 last:border-b-0">
      {/* Product Image */}
      <div className="w-16 h-16 bg-muted rounded-lg flex-shrink-0 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
        <p className="text-xs text-muted-foreground">by {item.vendor.name}</p>
        <p className="text-sm font-semibold text-primary">₹{item.price}</p>
        
        {/* Customization Info */}
        {item.customization && (
          <div className="text-xs text-muted-foreground mt-1">
            {item.customization.quantity && `Qty: ${item.customization.quantity}`}
            {item.customization.message && ` • Message: ${item.customization.message}`}
          </div>
        )}
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
          className="h-8 w-8 p-0"
        >
          <Minus className="h-3 w-3" />
        </Button>
        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
          className="h-8 w-8 p-0"
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>

      {/* Remove Button */}
      <Button
        size="sm"
        variant="ghost"
        onClick={() => removeItem(item.cartId)}
        className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-3 w-3" />
      </Button>
    </div>
  );

  // Render vendor group
  const renderVendorGroup = (vendorId: string) => {
    const vendorItems = getVendorItems(vendorId);
    const vendor = vendorItems[0]?.vendor;
    const vendorTotal = vendorItems?.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
      <div key={vendorId} className="space-y-2">
        {/* Vendor Header */}
        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-xs font-semibold text-primary">
                {vendor?.name?.charAt(0) || 'V'}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium">{vendor?.name}</p>
              <p className="text-xs text-muted-foreground">{vendorItems?.length} items</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">₹{vendorTotal.toLocaleString()}</p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => clearVendorItems(vendorId)}
              className="h-6 px-2 text-xs text-muted-foreground hover:text-destructive"
            >
              Remove all
            </Button>
          </div>
        </div>

        {/* Vendor Items */}
        <div className="space-y-1">
          {vendorItems?.map(renderCartItem)}
        </div>
      </div>
    );
  };

  // Empty state
  if (isEmpty) {
    return (
      <Card className={getCartClasses()}>
        <CardContent className="p-6 text-center">
          <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium mb-2">Your cart is empty</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Add some items to get started
          </p>
          {onClose && (
            <Button variant="outline" onClick={onClose}>
              Continue Shopping
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={getCartClasses()}>
      {/* Cart Header */}
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Cart ({totalItems})
          </CardTitle>
          <div className="flex items-center gap-2">
            {isMultiVendor && (
              <Badge variant="secondary" className="text-xs">
                Multi-vendor
              </Badge>
            )}
            {onClose && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onClose}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Error Display */}
        {error && (
          <div className="p-3 bg-destructive/10 border-b border-destructive/20">
            <div className="flex items-center gap-2 text-destructive text-sm">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="max-h-64 overflow-y-auto">
          {showVendorGrouping && isMultiVendor ? (
            <div className="space-y-4 p-3">
              {vendors?.map(renderVendorGroup)}
            </div>
          ) : (
            <div className="space-y-1">
              {items?.map(renderCartItem)}
            </div>
          )}
        </div>

        {/* Promo Code Section */}
        {showPromoCodes && (
          <div className="p-3 border-t border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Promo Code</span>
            </div>
            
            {workflow?.promoCode ? (
              <div className="flex items-center justify-between p-2 bg-success/10 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span className="text-sm font-medium">{workflow.promoCode}</span>
                  <span className="text-xs text-success">
                    -₹{workflow.promoDiscount.toLocaleString()}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={removePromoCode}
                  className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Input
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 h-8 text-sm"
                />
                <Button
                  size="sm"
                  onClick={handleApplyPromo}
                  disabled={!promoCode?.trim() || isApplyingPromo}
                  className="h-8 px-3"
                >
                  Apply
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Cart Summary */}
        <div className="p-3 border-t border-border/50 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>
          
          {workflow?.deliveryFee && (
            <div className="flex justify-between text-sm">
              <span>Delivery</span>
              <span>₹{workflow.deliveryFee.toLocaleString()}</span>
            </div>
          )}
          
          {workflow?.tax && (
            <div className="flex justify-between text-sm">
              <span>Tax</span>
              <span>₹{workflow.tax.toLocaleString()}</span>
            </div>
          )}
          
          {workflow?.promoDiscount > 0 && (
            <div className="flex justify-between text-sm text-success">
              <span>Discount</span>
              <span>-₹{workflow.promoDiscount.toLocaleString()}</span>
            </div>
          )}
          
          <Separator />
          
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>₹{finalTotal.toLocaleString()}</span>
          </div>
        </div>

        {/* Action Buttons */}
        {showCheckout && (
          <div className="p-3 border-t border-border/50 space-y-2">
            <Button
              className="w-full"
              onClick={() => {
                startCheckout();
                onCheckout?.();
              }}
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : 'Proceed to Checkout'}
            </Button>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearCart}
                className="flex-1"
              >
                Clear Cart
              </Button>
              {onClose && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onClose}
                  className="flex-1"
                >
                  Continue Shopping
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Floating Cart Variant
export const FloatingCart = (props: Omit<UnifiedCartProps, 'variant'>) => (
  <UnifiedCart {...props} variant="floating" />
);

// Full Cart Variant
export const FullCart = (props: Omit<UnifiedCartProps, 'variant'>) => (
  <UnifiedCart {...props} variant="full" />
);

// Sidebar Cart Variant
export const SidebarCart = (props: Omit<UnifiedCartProps, 'variant'>) => (
  <UnifiedCart {...props} variant="sidebar" />
);

// Modal Cart Variant
export const ModalCart = (props: Omit<UnifiedCartProps, 'variant'>) => (
  <UnifiedCart {...props} variant="modal" />
);

// Export default for easy importing
export default UnifiedCart;
