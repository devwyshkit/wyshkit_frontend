import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Stepper } from "@/components/ui/stepper";
import { 
  ArrowLeft, 
  MapPin, 
  CreditCard, 
  Smartphone, 
  Building,
  Truck,
  Clock,
  Shield,
  CheckCircle,
  Wallet
} from "lucide-react";
import { useCartWorkflow } from "@/hooks/useCartWorkflow";
import { useToast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// WYSHKIT Checkout Page - Amazon one-page checkout pattern
// Following specification for streamlined order completion
export default function Checkout() {
  const navigate = useNavigate();
  const { checkout } = useCartWorkflow();
  const { toast } = useToast();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState("home");
  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [isBusinessPurchase, setIsBusinessPurchase] = useState(false);
  const [gstin, setGstin] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const steps = [
    { id: "address", title: "Address", icon: MapPin },
    { id: "payment", title: "Payment", icon: CreditCard },
    { id: "review", title: "Review", icon: CheckCircle }
  ];

  const addresses = [
    {
      id: "home",
      label: "Home",
      address: "Tech Park, Whitefield, Bangalore 560066",
      deliveryTime: "4:30 PM today",
      isDefault: true
    },
    {
      id: "office", 
      label: "Office",
      address: "MG Road, Bangalore 560001",
      deliveryTime: "Tomorrow by 10 AM",
      isDefault: false
    }
  ];

  const paymentMethods = [
    {
      id: "upi",
      label: "UPI - Google Pay",
      description: "****@okhdfcbank",
      icon: Smartphone,
      verified: true
    },
    {
      id: "card",
      label: "Credit/Debit Card", 
      description: "**** **** **** 1234",
      icon: CreditCard,
      verified: false
    },
    {
      id: "netbanking",
      label: "Net Banking",
      description: "All major banks supported",
      icon: Building,
      verified: false
    },
    {
      id: "wallet",
      label: "Digital Wallets",
      description: "Paytm, PhonePe, Amazon Pay",
      icon: Wallet,
      verified: true
    }
  ];

  // Mock order summary
  const orderSummary = {
    readyToShip: {
      vendor: "QuickGifts",
      amount: 385,
      items: ["Coffee Mug + Gift wrap"]
    },
    pendingPreview: {
      vendor: "OfficeGifts", 
      amount: 12699,
      items: ["T-Shirts × 50 + Design"]
    },
    total: 13084
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    try {
      const selectedAddr = addresses?.find(addr => addr.id === selectedAddress);
      const result = await checkout(selectedAddr, selectedPayment);
      
      if (result.success) {
        toast({
          title: "Order placed successfully!",
          description: `Order #${result.orderId} is being processed`,
        });
        navigate(`/orders/${result.orderId}`);
      }
    } catch (error) {
      toast({
        title: "Order failed",
        description: "Please try again or contact support",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 p-4">
        <div className="flex items-center gap-3 mb-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
            className="h-10 w-10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Checkout</h1>
        </div>

        {/* Progress Indicator */}
        <Stepper 
          steps={steps}
          currentStep={currentStep}
          className="w-full"
        />
      </div>

      {/* Checkout Content */}
      <div className="p-4 space-y-6">
        {/* Address Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Delivery Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
              {addresses?.map((address) => (
                <div key={address.id} className="flex items-start space-x-3 space-y-0 p-3 border border-border/50 rounded-lg">
                  <RadioGroupItem value={address.id} id={address.id} className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor={address.id} className="cursor-pointer">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{address.label}</span>
                        {address.isDefault && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {address.address}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-success mt-1">
                        <Clock className="h-3 w-3" />
                        <span>Delivers by {address.deliveryTime}</span>
                      </div>
                    </Label>
                  </div>
                </div>
              ))}
            </RadioGroup>
            
            <Button variant="outline" className="w-full mt-3">
              + Add New Address
            </Button>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Ready to Ship Order */}
            <div className="border border-border/50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">{orderSummary.readyToShip.vendor} Order</h3>
                <span className="font-semibold">₹{orderSummary.readyToShip.amount}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {orderSummary.readyToShip.items.join(", ")}
              </p>
              <div className="flex items-center gap-1 text-sm text-success">
                <Truck className="h-3 w-3" />
                <span>Estimated delivery: 35 mins</span>
              </div>
            </div>

            {/* Custom Order */}
            <div className="border border-warning/50 rounded-lg p-3 bg-warning/5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">{orderSummary.pendingPreview.vendor} Order</h3>
                <span className="font-semibold">₹{orderSummary.pendingPreview.amount}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {orderSummary.pendingPreview.items.join(", ")}
              </p>
              <div className="flex items-center gap-1 text-sm text-warning">
                <Clock className="h-3 w-3" />
                <span>Ships after preview approval</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Estimated delivery: 5-7 days after approval
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
              {paymentMethods?.map((method) => (
                <div key={method.id} className="flex items-center space-x-3 space-y-0 p-3 border border-border/50 rounded-lg">
                  <RadioGroupItem value={method.id} id={method.id} />
                  <method.icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <Label htmlFor={method.id} className="cursor-pointer">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{method.label}</span>
                        {method.verified && (
                          <CheckCircle className="h-4 w-4 text-success" />
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {method.description}
                      </div>
                    </Label>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Business Purchase */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="business"
              checked={isBusinessPurchase}
              onCheckedChange={(checked) => setIsBusinessPurchase(checked === true)}
              />
              <Label htmlFor="business" className="cursor-pointer">
                This is a business purchase
              </Label>
            </div>
            
            {isBusinessPurchase && (
              <div className="mt-3 space-y-3">
                <div>
                  <Label htmlFor="gstin" className="text-sm">GSTIN</Label>
                  <Input
                    id="gstin"
                    placeholder="29AABBCC1234D1ZE"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="gst-invoice" />
                  <Label htmlFor="gst-invoice" className="text-sm">
                    Email GST invoice
                  </Label>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Summary & Order */}
      <div className="sticky bottom-0 bg-background border-t border-border/50 p-4 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Ready to Ship:</span>
            <span>₹{orderSummary.readyToShip.amount} ({orderSummary.readyToShip.vendor})</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Pending Preview:</span>
            <span>₹{orderSummary.pendingPreview.amount} ({orderSummary.pendingPreview.vendor})</span>
          </div>
          <Separator />
          <div className="flex justify-between font-semibold text-lg">
            <span>Total Payment:</span>
            <span className="text-primary">₹{orderSummary.total}</span>
          </div>
        </div>

        <Button 
          className="w-full h-12 text-base"
          onClick={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 animate-spin" />
              Processing...
            </span>
          ) : (
            `Place Order - ₹${orderSummary.total}`
          )}
        </Button>
        
        <p className="text-xs text-center text-muted-foreground">
          By placing order, you agree to Terms & Conditions
        </p>
      </div>
    </div>
  );
}