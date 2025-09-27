import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCartWorkflow, type CartItem } from "@/hooks/useCartWorkflow";
import { useQuery } from "@tanstack/react-query";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
export const MultiVendorCart = () => {
  const { updateQuantity, removeFromCart, calculateCartSummary, isLoading } = useCartWorkflow();
  const [activeVendor, setActiveVendor] = useState<string>('');

  const { data: cart = [] } = useQuery<CartItem[]>({
    queryKey: ['cart'],
    initialData: [
      {
        id: '1',
        productId: 'p1',
        productName: 'Corporate T-Shirts (50)',
        vendorId: 'v1',
        vendorName: 'QuickGifts',
        quantity: 50,
        price: 199,
        customization: {
          zones: ['front', 'back'],
          files: [],
          instructions: 'Logo on front chest, company name on back',
          designCost: 2500
        },
        addOns: {
          giftWrap: true,
          personalMessage: false,
          customLogo: true
        }
      },
      {
        id: '2',
        productId: 'p2',
        productName: 'Bluetooth Speaker',
        vendorId: 'v2',
        vendorName: 'TechGadgets',
        quantity: 1,
        price: 1999,
        addOns: {
          giftWrap: true,
          personalMessage: true,
          customLogo: false
        }
      }
    ]
  });

  const cartSummary = calculateCartSummary(cart);

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = async (itemId: string) => {
    await removeFromCart(itemId);
  };

  if (cart?.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <ShoppingBag className="h-12 w-12 text-hsl(var(--on-surface-variant)) mb-4" />
          <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
          <p className="text-hsl(var(--on-surface-variant)) text-center mb-4">
            Add some products to get started with your order
          </p>
          <Button>Continue Shopping</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Cart ({cart?.length} items)</h2>
        <Badge variant="outline">{cartSummary.vendors?.length} vendors</Badge>
      </div>

      <Tabs value={activeVendor || cartSummary.vendors[0]?.id} onValueChange={setActiveVendor}>
        <TabsList className="grid w-full grid-cols-2">
          {cartSummary.vendors?.map((vendor) => (
            <TabsTrigger key={vendor.id} value={vendor.id}>
              {vendor.name} ({vendor.items?.length})
            </TabsTrigger>
          ))}
        </TabsList>

        {cartSummary.vendors?.map((vendor) => (
          <TabsContent key={vendor.id} value={vendor.id} className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{vendor.name}</span>
                  <Badge>₹{vendor.subtotal.toLocaleString()}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {vendor.items?.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 border border-hsl(var(--outline-variant)) rounded-lg">
                    <div className="h-16 w-16 bg-hsl(var(--surface-variant)) rounded-lg flex items-center justify-center">
                      <ShoppingBag className="h-8 w-8 text-hsl(var(--on-surface-variant))" />
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <h4 className="font-medium">{item.productName}</h4>
                      <p className="text-sm text-hsl(var(--on-surface-variant))">
                        ₹{item.price.toLocaleString()} each
                      </p>
                      
                      {item.customization && (
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className="text-xs">Custom Design</Badge>
                          {item.addOns?.giftWrap && <Badge variant="outline" className="text-xs">Gift Wrap</Badge>}
                          {item.addOns?.personalMessage && <Badge variant="outline" className="text-xs">Message</Badge>}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={isLoading || item.quantity <= 1}
                        className="h-8 w-8"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      
                      <span className="w-12 text-center font-medium">{item.quantity}</span>
                      
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={isLoading}
                        className="h-8 w-8"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="text-right">
                      <p className="font-medium">
                        ₹{((item.price * item.quantity) + (item.customization?.designCost || 0)).toLocaleString()}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(item.id)}
                        disabled={isLoading}
                        className="text-hsl(var(--error)) hover:text-hsl(var(--error))"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{cartSummary.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Taxes (GST 18%)</span>
            <span>₹{cartSummary.taxes.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>{cartSummary.delivery === 0 ? 'Free' : `₹${cartSummary.delivery}`}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{cartSummary.total.toLocaleString()}</span>
          </div>
          
          <Button className="w-full mt-6" size="lg">
            Proceed to Checkout
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};