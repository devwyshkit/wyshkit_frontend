import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Stepper } from "@/components/ui/stepper";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useCartWorkflow, type CartItem } from "@/hooks/useCartWorkflow";
import { MapPin, CreditCard, Package, Check, Truck } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface Address {
  id: string;
  type: 'home' | 'office';
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
}

interface CheckoutFlowProps {
  cartItems: CartItem[];
  onOrderComplete: (orderId: string) => void;
}

export const CheckoutFlow = ({ cartItems, onOrderComplete }: CheckoutFlowProps) => {
  const { calculateCartSummary, checkout, isLoading } = useCartWorkflow();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [businessDetails, setBusinessDetails] = useState({
    gstin: '',
    companyName: '',
    emailInvoice: false
  });

  // Sample addresses
  const addresses: Address[] = [
    {
      id: 'home',
      type: 'home',
      name: 'Home Address',
      line1: 'Tech Park, Whitefield',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560066',
      phone: '+91-9876543210'
    },
    {
      id: 'office',
      type: 'office',
      name: 'Office Address',
      line1: 'MG Road, Central Business District',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
      phone: '+91-9876543211'
    }
  ];

  const cartSummary = calculateCartSummary(cartItems);

  const steps = [
    { title: 'Address', icon: MapPin },
    { title: 'Payment', icon: CreditCard },
    { title: 'Review', icon: Package }
  ];

  const handleNext = () => {
    if (currentStep < steps?.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = async () => {
    const selectedAddr = addresses?.find(addr => addr.id === selectedAddress);
    if (!selectedAddr || !paymentMethod) return;

    const result = await checkout(selectedAddr, paymentMethod);
    if (result.success) {
      onOrderComplete(result.orderId!);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return selectedAddress !== '';
      case 1: return paymentMethod !== '';
      case 2: return true;
      default: return false;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Stepper */}
      <Card>
        <CardContent className="p-6">
          <Stepper 
            currentStep={currentStep}
            steps={steps?.map((step, index) => ({
              id: index.toString(),
              title: step.title,
              description: index <= currentStep ? 'Completed' : 'Pending',
              icon: step.icon
            }))}
          />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Address Step */}
          {currentStep === 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Delivery Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
                  {addresses?.map((address) => (
                    <div key={address.id} className="flex items-start space-x-3 p-4 border border-hsl(var(--outline-variant)) rounded-lg">
                      <RadioGroupItem value={address.id} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={address.type === 'home' ? 'outline' : 'secondary'}>
                            {address.type === 'home' ? '🏠 Home' : '🏢 Office'}
                          </Badge>
                        </div>
                        <p className="font-medium">{address.line1}</p>
                        {address.line2 && <p className="text-sm text-hsl(var(--on-surface-variant))">{address.line2}</p>}
                        <p className="text-sm text-hsl(var(--on-surface-variant))">
                          {address.city}, {address.state} {address.pincode}
                        </p>
                        <p className="text-sm text-hsl(var(--on-surface-variant))">{address.phone}</p>
                      </div>
                      <Button variant="ghost" size="sm">Change</Button>
                    </div>
                  ))}
                </RadioGroup>

                <Button variant="outline" className="w-full">
                  + Add New Address
                </Button>

                <div className="mt-6 space-y-4">
                  <h3 className="font-medium">Business Details (Optional)</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gstin">GSTIN</Label>
                      <Input
                        id="gstin"
                        placeholder="29AXXXXX1234Z1Z5"
                        value={businessDetails.gstin}
                        onChange={(e) => setBusinessDetails(prev => ({ ...prev, gstin: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="company">Company Name</Label>
                      <Input
                        id="company"
                        placeholder="TechCorp Solutions"
                        value={businessDetails.companyName}
                        onChange={(e) => setBusinessDetails(prev => ({ ...prev, companyName: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox 
                      checked={businessDetails.emailInvoice}
                      onCheckedChange={(checked) => 
                        setBusinessDetails(prev => ({ ...prev, emailInvoice: checked as boolean }))
                      }
                    />
                    <Label>Email quotation PDF</Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment Step */}
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-4 border border-hsl(var(--outline-variant)) rounded-lg">
                      <RadioGroupItem value="upi" />
                      <div className="flex-1">
                        <Label>UPI Payment</Label>
                        <p className="text-sm text-hsl(var(--on-surface-variant))">Pay using any UPI app</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 border border-hsl(var(--outline-variant)) rounded-lg">
                      <RadioGroupItem value="card" />
                      <div className="flex-1">
                        <Label>Credit/Debit Card</Label>
                        <p className="text-sm text-hsl(var(--on-surface-variant))">Visa, MasterCard, RuPay</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 border border-hsl(var(--outline-variant)) rounded-lg">
                      <RadioGroupItem value="netbanking" />
                      <div className="flex-1">
                        <Label>Net Banking</Label>
                        <p className="text-sm text-hsl(var(--on-surface-variant))">All major banks supported</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
                      <RadioGroupItem value="wallet" />
                      <div className="flex-1">
                        <Label>Digital Wallets</Label>
                        <p className="text-sm text-muted-foreground">Paytm, PhonePe, Amazon Pay</p>
                      </div>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          )}

          {/* Review Step */}
          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Review Your Order
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Vendor Summary */}
                {cartSummary.vendors?.map((vendor) => (
                  <div key={vendor.id} className="p-4 bg-hsl(var(--surface-variant)) rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{vendor.name}</h4>
                      <Badge variant="outline">₹{vendor.subtotal.toLocaleString()}</Badge>
                    </div>
                    <div className="space-y-2">
                      {vendor.items?.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span>{item.productName} × {item.quantity}</span>
                          <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <Separator />

                {/* Address Confirmation */}
                <div>
                  <h4 className="font-medium mb-2">Delivery Address</h4>
                  {selectedAddress && (
                    <div className="text-sm text-hsl(var(--on-surface-variant))">
                      {addresses?.find(addr => addr.id === selectedAddress)?.line1}
                    </div>
                  )}
                </div>

                <Separator />

                {/* Payment Method Confirmation */}
                <div>
                  <h4 className="font-medium mb-2">Payment Method</h4>
                  <div className="text-sm text-hsl(var(--on-surface-variant)) capitalize">
                    {paymentMethod?.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            {currentStep < steps?.length - 1 ? (
              <Button 
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Continue
              </Button>
            ) : (
              <Button 
                onClick={handlePlaceOrder}
                disabled={!canProceed() || isLoading}
                className="min-w-32"
              >
                {isLoading ? 'Processing...' : 'Place Order'}
              </Button>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>₹{cartSummary.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Taxes (GST 18%)</span>
                <span>₹{cartSummary.taxes.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Delivery</span>
                <span>{cartSummary.delivery === 0 ? 'Free' : `₹${cartSummary.delivery}`}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{cartSummary.total.toLocaleString()}</span>
              </div>
              
              <div className="mt-4 p-3 bg-hsl(var(--success-container)) rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4" />
                  <span>Secured by Razorpay</span>
                </div>
                <div className="flex items-center gap-2 text-sm mt-1">
                  <Truck className="h-4 w-4" />
                  <span>100% money-back guarantee</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};