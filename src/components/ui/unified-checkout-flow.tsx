import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  ArrowRight,
  MapPin,
  CreditCard,
  Truck,
  CheckCircle,
  Clock,
  Shield,
  Gift,
  Tag
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUnifiedCart } from '@/hooks/use-unified-cart';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Unified Checkout Flow Component - WYSHKIT Customer UI
// Consolidates all checkout functionality into a single, powerful component
// Replaces: CheckoutFlow and related checkout components

interface UnifiedCheckoutFlowProps {
  onComplete?: () => void;
  onCancel?: () => void;
  className?: string;
}

type CheckoutStep = 'address' | 'payment' | 'review' | 'confirmation';

export const UnifiedCheckoutFlow = ({
  onComplete,
  onCancel,
  className
}: UnifiedCheckoutFlowProps) => {
  const {
    items,
    totalPrice,
    isMultiVendor,
    vendors,
    workflow,
    setDeliveryAddress,
    setPaymentMethod,
    applyPromoCode,
    completeOrder,
    finalTotal,
    isLoading
  } = useUnifiedCart({
    enableWorkflow: true
  });

  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');
  const [formData, setFormData] = useState({
    address: {
      name: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      landmark: ''
    },
    payment: {
      method: 'card',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      nameOnCard: '',
      upiId: '',
      walletType: ''
    },
    delivery: {
      type: 'standard',
      instructions: '',
      giftWrap: false,
      giftMessage: ''
    }
  });

  const steps = [
    { id: 'address', title: 'Delivery Address', icon: MapPin },
    { id: 'payment', title: 'Payment', icon: CreditCard },
    { id: 'review', title: 'Review Order', icon: CheckCircle },
    { id: 'confirmation', title: 'Confirmation', icon: Gift }
  ] as const;

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  // Handle form data changes
  const handleFormChange = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  // Handle step navigation
  const handleNext = () => {
    if (currentStep === 'address') {
      setDeliveryAddress(formData.address);
      setCurrentStep('payment');
    } else if (currentStep === 'payment') {
      setPaymentMethod(formData.payment);
      setCurrentStep('review');
    } else if (currentStep === 'review') {
      setCurrentStep('confirmation');
    }
  };

  const handlePrevious = () => {
    if (currentStep === 'payment') {
      setCurrentStep('address');
    } else if (currentStep === 'review') {
      setCurrentStep('payment');
    } else if (currentStep === 'confirmation') {
      setCurrentStep('review');
    }
  };

  const handleCompleteOrder = async () => {
    try {
      await completeOrder();
      onComplete?.();
    } catch (error) {
      console.error('Order completion failed:', error);
    }
  };

  // Render step indicator
  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-8">
      {steps?.map((step, index) => {
        const StepIcon = step.icon;
        const isActive = index === currentStepIndex;
        const isCompleted = index < currentStepIndex;
        
        return (
          <div key={step.id} className="flex items-center">
            <div className={cn(
              "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors",
              isActive && "border-primary bg-primary text-primary-foreground",
              isCompleted && "border-success bg-success text-success-foreground",
              !isActive && !isCompleted && "border-muted-foreground text-muted-foreground"
            )}>
              {isCompleted ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <StepIcon className="h-5 w-5" />
              )}
            </div>
            <div className="ml-3">
              <p className={cn(
                "text-sm font-medium",
                isActive && "text-primary",
                isCompleted && "text-success",
                !isActive && !isCompleted && "text-muted-foreground"
              )}>
                {step.title}
              </p>
            </div>
            {index < steps?.length - 1 && (
              <div className="flex-1 h-px bg-border mx-4" />
            )}
          </div>
        );
      })}
    </div>
  );

  // Render address step
  const renderAddressStep = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.address.name}
            onChange={(e) => handleFormChange('address', 'name', e.target.value)}
            placeholder="Enter your full name"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={formData.address.phone}
            onChange={(e) => handleFormChange('address', 'phone', e.target.value)}
            placeholder="Enter your phone number"
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="address">Address</Label>
        <Textarea
          id="address"
          value={formData.address.address}
          onChange={(e) => handleFormChange('address', 'address', e.target.value)}
          placeholder="Enter your complete address"
          rows={3}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={formData.address.city}
            onChange={(e) => handleFormChange('address', 'city', e.target.value)}
            placeholder="Enter city"
          />
        </div>
        <div>
          <Label htmlFor="state">State</Label>
          <Input
            id="state"
            value={formData.address.state}
            onChange={(e) => handleFormChange('address', 'state', e.target.value)}
            placeholder="Enter state"
          />
        </div>
        <div>
          <Label htmlFor="pincode">Pincode</Label>
          <Input
            id="pincode"
            value={formData.address.pincode}
            onChange={(e) => handleFormChange('address', 'pincode', e.target.value)}
            placeholder="Enter pincode"
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="landmark">Landmark (Optional)</Label>
        <Input
          id="landmark"
          value={formData.address.landmark}
          onChange={(e) => handleFormChange('address', 'landmark', e.target.value)}
          placeholder="Enter landmark"
        />
      </div>
    </div>
  );

  // Render payment step
  const renderPaymentStep = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-base font-medium mb-4 block">Payment Method</Label>
        <RadioGroup
          value={formData.payment.method}
          onValueChange={(value) => handleFormChange('payment', 'method', value)}
        >
          <div className="flex items-center space-x-2 p-4 border rounded-lg">
            <RadioGroupItem value="card" id="card" />
            <Label htmlFor="card" className="flex-1 cursor-pointer">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                <span>Credit/Debit Card</span>
              </div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-2 p-4 border rounded-lg">
            <RadioGroupItem value="upi" id="upi" />
            <Label htmlFor="upi" className="flex-1 cursor-pointer">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>UPI</span>
              </div>
            </Label>
          </div>
          
          <div className="flex items-center space-x-2 p-4 border rounded-lg">
            <RadioGroupItem value="wallet" id="wallet" />
            <Label htmlFor="wallet" className="flex-1 cursor-pointer">
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4" />
                <span>Digital Wallet</span>
              </div>
            </Label>
          </div>
        </RadioGroup>
      </div>

      {formData.payment.method === 'card' && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              value={formData.payment.cardNumber}
              onChange={(e) => handleFormChange('payment', 'cardNumber', e.target.value)}
              placeholder="1234 5678 9012 3456"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                value={formData.payment.expiryDate}
                onChange={(e) => handleFormChange('payment', 'expiryDate', e.target.value)}
                placeholder="MM/YY"
              />
            </div>
            <div>
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                value={formData.payment.cvv}
                onChange={(e) => handleFormChange('payment', 'cvv', e.target.value)}
                placeholder="123"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="nameOnCard">Name on Card</Label>
            <Input
              id="nameOnCard"
              value={formData.payment.nameOnCard}
              onChange={(e) => handleFormChange('payment', 'nameOnCard', e.target.value)}
              placeholder="Enter name as on card"
            />
          </div>
        </div>
      )}

      {formData.payment.method === 'upi' && (
        <div>
          <Label htmlFor="upiId">UPI ID</Label>
          <Input
            id="upiId"
            value={formData.payment.upiId}
            onChange={(e) => handleFormChange('payment', 'upiId', e.target.value)}
            placeholder="Enter your UPI ID"
          />
        </div>
      )}

      {formData.payment.method === 'wallet' && (
        <div>
          <Label htmlFor="walletType">Wallet Type</Label>
          <Input
            id="walletType"
            value={formData.payment.walletType}
            onChange={(e) => handleFormChange('payment', 'walletType', e.target.value)}
            placeholder="Select wallet type"
          />
        </div>
      )}
    </div>
  );

  // Render review step
  const renderReviewStep = () => (
    <div className="space-y-6">
      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {items?.map((item) => (
            <div key={item.cartId} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-sm">{item.name}</h4>
                <p className="text-xs text-muted-foreground">by {item.vendor.name}</p>
                <p className="text-sm">Qty: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">₹{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            </div>
          ))}
          
          <Separator />
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivery</span>
              <span>₹{workflow?.deliveryFee || 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax</span>
              <span>₹{workflow?.tax || 0}</span>
            </div>
            {workflow?.promoDiscount > 0 && (
              <div className="flex justify-between text-sm text-success">
                <span>Discount</span>
                <span>-₹{workflow.promoDiscount.toLocaleString()}</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>₹{finalTotal.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Address */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Delivery Address
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm">
            <p className="font-medium">{formData.address.name}</p>
            <p>{formData.address.address}</p>
            <p>{formData.address.city}, {formData.address.state} - {formData.address.pincode}</p>
            <p>Phone: {formData.address.phone}</p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Method
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm">
            <p className="font-medium capitalize">{formData.payment.method}</p>
            {formData.payment.method === 'card' && (
              <p>**** **** **** {formData.payment.cardNumber?.slice(-4)}</p>
            )}
            {formData.payment.method === 'upi' && (
              <p>{formData.payment.upiId}</p>
            )}
            {formData.payment.method === 'wallet' && (
              <p>{formData.payment.walletType}</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Render confirmation step
  const renderConfirmationStep = () => (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle className="h-10 w-10 text-success" />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold mb-2">Order Placed Successfully!</h2>
        <p className="text-muted-foreground">
          Your order has been confirmed and you will receive a confirmation email shortly.
        </p>
      </div>
      
      <Card className="max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Order Total</p>
            <p className="text-2xl font-bold text-primary">₹{finalTotal.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">
              Estimated delivery: 2-3 business days
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Render current step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 'address':
        return renderAddressStep();
      case 'payment':
        return renderPaymentStep();
      case 'review':
        return renderReviewStep();
      case 'confirmation':
        return renderConfirmationStep();
      default:
        return null;
    }
  };

  return (
    <div className={cn("max-w-4xl mx-auto p-6", className)}>
      {/* Step Indicator */}
      {currentStep !== 'confirmation' && renderStepIndicator()}

      {/* Step Content */}
      <div className="mb-8">
        {renderStepContent()}
      </div>

      {/* Navigation Buttons */}
      {currentStep !== 'confirmation' && (
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={currentStep === 'address' ? onCancel : handlePrevious}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            {currentStep === 'address' ? 'Cancel' : 'Previous'}
          </Button>
          
          <Button
            onClick={currentStep === 'review' ? handleCompleteOrder : handleNext}
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Clock className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : currentStep === 'review' ? (
              <>
                Place Order
                <CheckCircle className="h-4 w-4" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      )}

      {/* Confirmation Actions */}
      {currentStep === 'confirmation' && (
        <div className="flex justify-center gap-4">
          <Button onClick={onComplete} className="flex items-center gap-2">
            <Gift className="h-4 w-4" />
            Continue Shopping
          </Button>
        </div>
      )}
    </div>
  );
};

// Export default for easy importing
export default UnifiedCheckoutFlow;
