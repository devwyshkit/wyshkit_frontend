// Testing Utilities - WYSHKIT Customer UI
// Comprehensive testing utilities for all components and hooks

import React from 'react';
import { Product, CartItem, Vendor } from '@/types/product';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Mock Data Generators
export const generateMockProduct = (overrides: Partial<Product> = {}): Product => ({
  id: 'p001',
  name: 'Test Product',
  price: 299,
  originalPrice: 399,
  discount: 25,
  image: '/placeholder.svg',
  images: ['/placeholder.svg', '/placeholder2.svg'],
  rating: 4.5,
  reviewCount: 128,
  vendor: {
    id: 'v001',
    name: 'Test Vendor',
    rating: 4.8,
    distance: '2.5 km',
    preparationTime: '30 mins',
    deliveryTime: '45 mins'
  },
  deliveryTime: '2-3 days',
  deliveryFee: 50,
  inStock: true,
  stockCount: 100,
  features: ['Feature 1', 'Feature 2'],
  badges: ['Popular', 'New'],
  isCustomizable: true,
  minQuantity: 1,
  maxQuantity: 99,
  category: 'Electronics',
  tags: ['gift', 'popular'],
  returnPolicy: '7 days return',
  warranty: '1 year warranty',
  isWishlisted: false,
  description: 'Test product description',
  ...overrides
});

export const generateMockCartItem = (overrides: Partial<CartItem> = {}): CartItem => ({
  ...generateMockProduct(),
  cartId: 'cart001',
  quantity: 1,
  customization: undefined,
  addedAt: new Date(),
  ...overrides
});

export const generateMockVendor = (overrides: Partial<Vendor> = {}): Vendor => ({
  id: 'v001',
  name: 'Test Vendor',
  rating: 4.8,
  distance: '2.5 km',
  preparationTime: '30 mins',
  deliveryTime: '45 mins',
  ...overrides
});

// Test Scenarios
export const testScenarios = {
  // Cart Scenarios
  emptyCart: {
    items: [],
    expectedTotal: 0,
    expectedItems: 0,
    expectedVendors: 0
  },
  
  singleItemCart: {
    items: [generateMockCartItem({ quantity: 2 })],
    expectedTotal: 598,
    expectedItems: 2,
    expectedVendors: 1
  },
  
  multiVendorCart: {
    items: [
      generateMockCartItem({ 
        id: 'p001', 
        vendor: generateMockVendor({ id: 'v001', name: 'Vendor 1' }),
        quantity: 1 
      }),
      generateMockCartItem({ 
        id: 'p002', 
        vendor: generateMockVendor({ id: 'v002', name: 'Vendor 2' }),
        quantity: 3 
      })
    ],
    expectedTotal: 1196,
    expectedItems: 4,
    expectedVendors: 2
  },
  
  // Product Scenarios
  basicProduct: generateMockProduct(),
  
  customizableProduct: generateMockProduct({
    isCustomizable: true,
    minQuantity: 10,
    maxQuantity: 100,
    features: ['Custom Logo', 'Bulk Pricing', 'Fast Delivery']
  }),
  
  outOfStockProduct: generateMockProduct({
    inStock: false,
    stockCount: 0
  }),
  
  // Checkout Scenarios
  validAddress: {
    name: 'John Doe',
    phone: '+91 9876543210',
    address: '123 Test Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    landmark: 'Near Test Mall'
  },
  
  validPayment: {
    method: 'card',
    cardNumber: '4111111111111111',
    expiryDate: '12/25',
    cvv: '123',
    nameOnCard: 'John Doe'
  },
  
  // Promo Code Scenarios
  validPromoCodes: ['SAVE10', 'WELCOME20', 'FIRST15'],
  invalidPromoCodes: ['INVALID', 'EXPIRED', 'WRONG123']
};

// Performance Testing Utilities
export const performanceTests = {
  // Measure component render time
  measureRenderTime: (componentName: string, renderFn: () => void): number => {
    const start = performance.now();
    renderFn();
    const end = performance.now();
    const renderTime = end - start;
    
    console.log(`${componentName} render time: ${renderTime.toFixed(2)}ms`);
    return renderTime;
  },
  
  // Measure hook execution time
  measureHookTime: (hookName: string, hookFn: () => void): number => {
    const start = performance.now();
    hookFn();
    const end = performance.now();
    const executionTime = end - start;
    
    console.log(`${hookName} execution time: ${executionTime.toFixed(2)}ms`);
    return executionTime;
  },
  
  // Memory usage measurement
  measureMemoryUsage: (): number => {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return memory.usedJSHeapSize / 1024 / 1024; // MB
    }
    return 0;
  }
};

// Accessibility Testing Utilities
export const accessibilityTests = {
  // Check for proper ARIA labels
  checkAriaLabels: (element: HTMLElement): boolean => {
    const interactiveElements = element.querySelectorAll('button, input, select, textarea, [role="button"]');
    let hasAllLabels = true;
    
    interactiveElements?.forEach(el => {
      const hasLabel = el.hasAttribute('aria-label') || 
                      el.hasAttribute('aria-labelledby') ||
                      el.closest('label') !== null;
      if (!hasLabel) {
        console.warn('Missing accessibility label:', el);
        hasAllLabels = false;
      }
    });
    
    return hasAllLabels;
  },
  
  // Check for proper heading hierarchy
  checkHeadingHierarchy: (element: HTMLElement): boolean => {
    const headings = element.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let isValidHierarchy = true;
    let lastLevel = 0;
    
    headings?.forEach(heading => {
      const level = parseInt(heading.tagName?.charAt(1));
      if (level > lastLevel + 1) {
        console.warn('Invalid heading hierarchy:', heading);
        isValidHierarchy = false;
      }
      lastLevel = level;
    });
    
    return isValidHierarchy;
  },
  
  // Check for proper color contrast
  checkColorContrast: (element: HTMLElement): boolean => {
    // This would require a color contrast library in a real implementation
    // For now, we'll check if elements have proper color classes
    const textElements = element.querySelectorAll('p, span, div, h1, h2, h3, h4, h5, h6');
    let hasProperContrast = true;
    
    textElements?.forEach(el => {
      const computedStyle = window.getComputedStyle(el);
      const color = computedStyle.color;
      const backgroundColor = computedStyle.backgroundColor;
      
      // Basic check - in real implementation, use a proper contrast ratio library
      if (color === backgroundColor) {
        console.warn('Potential color contrast issue:', el);
        hasProperContrast = false;
      }
    });
    
    return hasProperContrast;
  }
};

// Responsive Testing Utilities
export const responsiveTests = {
  // Test different screen sizes
  testScreenSizes: [
    { name: 'Mobile', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1440, height: 900 },
    { name: 'Large Desktop', width: 1920, height: 1080 }
  ],
  
  // Simulate screen size change
  simulateScreenSize: (width: number, height: number): void => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: width,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: height,
    });
    
    // Trigger resize event
    window.dispatchEvent(new Event('resize'));
  },
  
  // Test touch interactions
  simulateTouch: (element: HTMLElement, type: 'start' | 'move' | 'end'): void => {
    const touchEvent = new TouchEvent(`touch${type}`, {
      touches: [new Touch({
        identifier: 1,
        target: element,
        clientX: 100,
        clientY: 100
      })]
    });
    
    element.dispatchEvent(touchEvent);
  }
};

// Integration Testing Utilities
export const integrationTests = {
  // Test cart integration
  testCartIntegration: async (cartHook: any): Promise<boolean> => {
    try {
      // Test adding item
      await cartHook.addItem(testScenarios.basicProduct, 2);
      
      // Test updating quantity
      cartHook.updateQuantity('cart001', 3);
      
      // Test removing item
      cartHook.removeItem('cart001');
      
      // Test clearing cart
      cartHook.clearCart();
      
      return true;
    } catch (error) {
      console.error('Cart integration test failed:', error);
      return false;
    }
  },
  
  // Test checkout integration
  testCheckoutIntegration: async (checkoutFlow: any): Promise<boolean> => {
    try {
      // Test address step
      checkoutFlow.setDeliveryAddress(testScenarios.validAddress);
      
      // Test payment step
      checkoutFlow.setPaymentMethod(testScenarios.validPayment);
      
      // Test promo code
      const promoResult = await checkoutFlow.applyPromoCode('SAVE10');
      
      return promoResult;
    } catch (error) {
      console.error('Checkout integration test failed:', error);
      return false;
    }
  }
};

// Error Testing Utilities
export const errorTests = {
  // Test error handling
  testErrorHandling: (fn: () => void, expectedError?: string): boolean => {
    try {
      fn();
      return false; // Should have thrown an error
    } catch (error) {
      if (expectedError && !error.message.includes(expectedError)) {
        console.error('Unexpected error:', error);
        return false;
      }
      return true;
    }
  },
  
  // Test network error simulation
  simulateNetworkError: (): Promise<never> => {
    return Promise.reject(new Error('Network error'));
  },
  
  // Test validation errors
  testValidationErrors: (validator: (data: any) => boolean, invalidData: any[]): boolean => {
    return invalidData?.every(data => {
      try {
        const result = validator(data);
        return !result; // Should return false for invalid data
      } catch (error) {
        return true; // Should throw error for invalid data
      }
    });
  }
};

// Export all testing utilities
export const testingUtils = {
  generateMockProduct,
  generateMockCartItem,
  generateMockVendor,
  testScenarios,
  performanceTests,
  accessibilityTests,
  responsiveTests,
  integrationTests,
  errorTests
};

export default testingUtils;
