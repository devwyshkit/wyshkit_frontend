import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  Heart, 
  Tag,
  Clock,
  Truck,
  Gift
} from "lucide-react";
import { useUnifiedCart } from "@/hooks/use-unified-cart";
import { UnifiedCheckoutFlow } from "@/components/ui/unified-checkout-flow";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// WYSHKIT Unified Cart - Consolidated cart system
// Using unified cart hook and components
export default function Cart() {
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);
  
  const {
    items,
    totalItems,
    totalPrice,
    isMultiVendor,
    vendors,
    isLoading,
    error,
    workflow,
    updateQuantity,
    removeItem,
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

  // Handle checkout flow
  const handleProceedToCheckout = () => {
    setShowCheckout(true);
  };

  const handleCheckoutComplete = () => {
    setShowCheckout(false);
    navigate("/");
  };

  const handleCheckoutCancel = () => {
    setShowCheckout(false);
  };

  // Show checkout flow if active
  if (showCheckout) {
    return (
      <UnifiedCheckoutFlow
        onComplete={handleCheckoutComplete}
        onCancel={handleCheckoutCancel}
      />
    );
  }

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 bg-background border-b border-border/50 p-4">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/')}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold">Your Cart</h1>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
            <Gift className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some gifts to get started</p>
          <Button onClick={() => navigate('/')}>
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate(-1)}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Your Cart</h1>
              <p className="text-sm text-muted-foreground">
                {totalItems} items • {vendors?.length} vendors
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={clearCart}>Clear All</Button>
            <Button variant="ghost" size="sm">Save Cart</Button>
          </div>
        </div>
      </div>

      {/* Cart Content */}
      <div className="p-4 space-y-6">
        {/* Vendor Sections */}
        <Tabs defaultValue={vendors[0]} className="w-full">
          <TabsList className="w-full">
            {vendors?.map((vendorId) => {
              const vendorItems = getVendorItems(vendorId);
              const vendor = vendorItems[0]?.vendor;
              return (
                <TabsTrigger key={vendorId} value={vendorId} className="flex-1 text-xs">
                  {vendor?.name || vendorId}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {vendors?.map((vendorId) => {
            const vendorItems = getVendorItems(vendorId);
            const vendor = vendorItems[0]?.vendor;
            const hasCustomOrders = vendorItems?.some(item => item.customization);
            
            return (
              <TabsContent key={vendorId} value={vendorId} className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">{vendor?.name || vendorId}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>Delivers in {vendorItems[0]?.deliveryTime || '2-3 days'}</span>
                          {hasCustomOrders && (
                            <>
                        <Badge variant="secondary" className="text-xs">
                          Preview Pending
                        </Badge>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {vendorItems?.map((item) => (
                      <div key={item.cartId} className="flex gap-3 p-3 border border-border/50 rounded-lg">
                        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div>
                            <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                            {item.customization && (
                              <p className="text-xs text-muted-foreground">
                                Custom: {item.customization.message || 'Customized item'}
                              </p>
                            )}
                            {item.features && item.features?.length > 0 && (
                              <div className="flex gap-1 mt-1">
                                {item.features?.slice(0, 2).map((feature, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs">
                                    {feature}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Button 
                                variant="outline" 
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center text-sm">{item.quantity}</span>
                              <Button 
                                variant="outline" 
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            
                            <div className="text-right">
                              <div className="font-semibold text-primary">
                                ₹{(item.price * item.quantity).toLocaleString()}
                              </div>
                              {item.customization && (
                                <div className="text-xs text-muted-foreground">
                                  + customization
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" className="h-8 text-xs">
                              <Heart className="h-3 w-3 mr-1" />
                              Save for Later
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 text-xs text-destructive"
                              onClick={() => removeItem(item.cartId)}
                            >
                              <Trash2 className="h-3 w-3 mr-1" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    <Separator />

                    {/* Vendor Summary */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Items:</span>
                        <span>₹{vendorItems?.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Platform fee:</span>
                        <span>₹{Math.round(vendorItems?.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.02)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery:</span>
                        <span>₹{vendorItems?.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 1000 ? 0 : 50}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold">
                        <span>Vendor Total:</span>
                        <span className="text-primary">
                          ₹{(vendorItems?.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 
                              Math.round(vendorItems?.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.02) + 
                              (vendorItems?.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 1000 ? 0 : 50)).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Vendor Action */}
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => clearVendorItems(vendorId)}
                      >
                        Remove All
                      </Button>
                      {hasCustomOrders ? (
                        <Button variant="outline" className="flex-1" disabled>
                          <Clock className="h-4 w-4 mr-2" />
                          Awaiting Preview
                        </Button>
                      ) : (
                        <Button className="flex-1">
                          <Truck className="h-4 w-4 mr-2" />
                          Order from {vendor?.name || vendorId}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Promo Code */}
        {workflow?.promoCode ? (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between p-2 bg-success/10 rounded-lg">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-success" />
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
                  ×
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter coupon code"
                    className="pl-10"
                  />
                </div>
                <Button disabled>
                  Apply
                </Button>
              </div>
              
              <div className="mt-3 text-xs text-muted-foreground">
                Available: SAVE10, WELCOME20, FIRST15
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Bottom Summary & Checkout */}
      <div className="sticky bottom-0 bg-background border-t border-border/50 p-4 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Taxes & Fees:</span>
            <span>₹{workflow?.tax || 0}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Delivery:</span>
            <span>₹{workflow?.deliveryFee || 0}</span>
          </div>
          {workflow?.promoDiscount > 0 && (
            <div className="flex justify-between text-sm text-success">
              <span>Discount:</span>
              <span>-₹{workflow.promoDiscount.toLocaleString()}</span>
            </div>
          )}
          <Separator />
          <div className="flex justify-between font-semibold text-lg">
            <span>Total:</span>
            <span className="text-primary">₹{finalTotal.toLocaleString()}</span>
          </div>
          {workflow?.promoDiscount > 0 && (
            <p className="text-sm text-success">You saved ₹{workflow.promoDiscount.toLocaleString()} with coupon!</p>
          )}
        </div>
        
        <Button 
          className="w-full h-12 text-base"
          onClick={handleProceedToCheckout}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : `Proceed to Checkout - ₹${finalTotal.toLocaleString()}`}
        </Button>
      </div>
    </div>
  );
}