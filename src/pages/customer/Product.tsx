import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { 
  ArrowLeft, 
  Star, 
  Heart, 
  Share2, 
  Info, 
  MapPin, 
  Truck, 
  RefreshCw,
  Plus,
  Minus,
  ChevronDown,
  Gift,
  ImageIcon
} from "lucide-react";
import { useUnifiedCart } from "@/hooks/use-unified-cart";
import { useToast } from "@/hooks/use-toast";
import { useDeviceType } from "@/hooks/use-mobile";
import { useCarouselGestures } from "@/hooks/use-mobile-gestures";
import { cn } from "@/lib/utils";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// WYSHKIT Product Detail Modal - Unified template for all product types
// Following Myntra/Amazon product page pattern from specification
export default function Product() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { addItem } = useUnifiedCart();
  const { toast } = useToast();
  const deviceType = useDeviceType();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, boolean>>({});
  const [personalMessage, setPersonalMessage] = useState("");
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Touch gestures for image carousel
  const carouselRef = useCarouselGestures(
    () => setCurrentImageIndex(prev => Math.min(prev + 1, product.images?.length - 1)),
    () => setCurrentImageIndex(prev => Math.max(prev - 1, 0))
  );

  // Mock product data following specification
  const product = {
    id: productId || "p001",
    name: "Corporate Cotton T-Shirt",
    price: 199,
    originalPrice: 149,
    bulkPrice: { minQty: 25, price: 149 },
    description: "Perfect for daily coffee",
    rating: 4.6,
    reviewCount: 324,
    vendor: {
      id: "og001",
      name: "OfficeGifts",
      rating: 4.3,
      deliveryTime: "35 mins"
    },
    images: [
      "/placeholder.svg",
      "/placeholder.svg", 
      "/placeholder.svg",
      "/placeholder.svg"
    ],
    minQuantity: 1,
    maxQuantity: 100,
    isCustomizable: true,
    addOns: [
      { 
        id: "design", 
        label: "Add design", 
        price: 50, 
        unit: "pc", 
        minQty: 25,
        description: "Screen printing or embroidery"
      },
      { 
        id: "giftwrap", 
        label: "Gift wrapping", 
        price: 25, 
        unit: "pc",
        description: "Premium gift packaging" 
      },
      { 
        id: "message", 
        label: "Personal message", 
        price: 15, 
        maxChars: 80,
        description: "Custom message card"
      }
    ],
    specifications: {
      material: "100% Cotton",
      weight: "180 GSM",
      care: "Machine wash",
      brand: "FabricCraft",
      origin: "Made in India",
      certification: "BIS Certified"
    },
    delivery: {
      time: "35 mins",
      free: true,
      pincode: true
    }
  };

  const calculateTotalPrice = () => {
    const basePrice = quantity >= (product.bulkPrice?.minQty || 0) ? 
      (product.bulkPrice?.price || product.price) : product.price;
    
    let addOnPrice = 0;
    Object.entries(selectedAddOns).forEach(([key, selected]) => {
      if (selected) {
        const addOn = product.addOns?.find(a => a.id === key);
        if (addOn) {
          addOnPrice += addOn.price * (addOn.unit === 'pc' ? quantity : 1);
        }
      }
    });
    
    return (basePrice * quantity) + addOnPrice;
  };

  const handleQuantityChange = (delta: number) => {
    const newQty = Math.max(product.minQuantity, Math.min(product.maxQuantity, quantity + delta));
    setQuantity(newQty);
  };

  const handleAddOnToggle = (addOnId: string) => {
    setSelectedAddOns(prev => ({
      ...prev,
      [addOnId]: !prev[addOnId]
    }));
  };

  const handleAddToCart = async () => {
    const cartItem = {
      id: `${product.id}-${Date.now()}`,
      name: product.name,
      price: calculateTotalPrice(),
      quantity: 1, // Cart quantity is always 1, product quantity is internal
      vendorId: product.vendor.id,
      image: product.images[0],
      customization: {
        quantity: quantity,
        addOns: selectedAddOns,
        message: personalMessage
      }
    };

    try {
      await addItem(cartItem);
      toast({
        title: "Added to cart",
        description: `${quantity} × ${product.name} added successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive"
      });
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  // Responsive classes based on device type
  const getResponsiveClasses = () => {
    const baseClasses = "min-h-screen bg-background";
    const deviceClasses = {
      mobile: "mobile-optimized",
      tablet: "tablet-optimized", 
      desktop: "desktop-optimized"
    };
    return cn(baseClasses, deviceClasses[deviceType]);
  };

  const getHeaderClasses = () => {
    const baseClasses = "sticky z-10 bg-background border-b border-border/50 p-4";
    const deviceClasses = {
      mobile: "top-0",
      tablet: "top-16", // Account for app bar
      desktop: "top-20" // Account for larger header
    };
    return cn(baseClasses, deviceClasses[deviceType]);
  };

  const getImageCarouselClasses = () => {
    const baseClasses = "relative";
    const deviceClasses = {
      mobile: "h-64",
      tablet: "h-80",
      desktop: "h-96"
    };
    return cn(baseClasses, deviceClasses[deviceType]);
  };

  const getContentClasses = () => {
    const baseClasses = "space-y-6";
    const deviceClasses = {
      mobile: "p-4",
      tablet: "p-6",
      desktop: "p-8"
    };
    return cn(baseClasses, deviceClasses[deviceType]);
  };

  const getBottomActionsClasses = () => {
    const baseClasses = "sticky bg-background border-t border-border/50 p-4 space-y-3";
    const deviceClasses = {
      mobile: "bottom-0",
      tablet: "bottom-0",
      desktop: "bottom-0"
    };
    return cn(baseClasses, deviceClasses[deviceType]);
  };

  return (
    <div className={getResponsiveClasses()}>
      {/* Responsive Header */}
      <div className={getHeaderClasses()}>
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
            className={cn(
              "h-10 w-10",
              deviceType === 'mobile' && "h-12 w-12" // Larger touch target on mobile
            )}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "h-10 w-10",
                deviceType === 'mobile' && "h-12 w-12" // Larger touch target on mobile
              )}
            >
              <Heart className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "h-10 w-10",
                deviceType === 'mobile' && "h-12 w-12" // Larger touch target on mobile
              )}
            >
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Responsive Product Images with Touch Gestures */}
      <div ref={carouselRef} className={getImageCarouselClasses()}>
        <Carousel className="w-full h-full">
          <CarouselContent className="h-full">
            {product.images?.map((image, index) => (
              <CarouselItem key={index} className="h-full">
                <div className={cn(
                  "w-full h-full bg-muted flex items-center justify-center",
                  deviceType === 'mobile' ? "aspect-square" : "aspect-video"
                )}>
                  <ImageIcon className={cn(
                    "text-muted-foreground",
                    deviceType === 'mobile' ? "h-16 w-16" : "h-20 w-20"
                  )} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        
        {/* Responsive Image Indicators */}
        <div className={cn(
          "absolute flex gap-1",
          deviceType === 'mobile' ? "bottom-3 right-3" : "bottom-4 right-4"
        )}>
          {product.images?.map((_, index) => (
            <div 
              key={index} 
              className={cn(
                "rounded-full transition-colors duration-200",
                index === currentImageIndex 
                  ? "bg-white" 
                  : "bg-white/60",
                deviceType === 'mobile' ? "w-1.5 h-1.5" : "w-2 h-2"
              )} 
            />
          ))}
        </div>
      </div>

      {/* Responsive Product Info */}
      <div className={getContentClasses()}>
        {/* Responsive Basic Info */}
        <div className="space-y-3">
          <h1 className={cn(
            "font-semibold",
            deviceType === 'mobile' ? "text-lg" : "text-xl"
          )}>{product.name}</h1>
          
          <div className={cn(
            "flex items-baseline gap-3",
            deviceType === 'mobile' ? "flex-col items-start gap-2" : "flex-row"
          )}>
            <span className={cn(
              "font-bold text-primary",
              deviceType === 'mobile' ? "text-xl" : "text-2xl"
            )}>₹{product.price}</span>
            {product.bulkPrice && (
              <div className={cn(
                "flex items-center gap-2",
                deviceType === 'mobile' ? "flex-col items-start gap-1" : "flex-row"
              )}>
                <span className={cn(
                  "font-semibold text-success",
                  deviceType === 'mobile' ? "text-base" : "text-lg"
                )}>₹{product.bulkPrice.price}</span>
                <span className="text-sm text-muted-foreground">({product.bulkPrice.minQty}+ pieces)</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={cn(
                    "h-6 w-6",
                    deviceType === 'mobile' && "h-8 w-8" // Larger touch target
                  )}
                >
                  <Info className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          <p className={cn(
            "text-muted-foreground",
            deviceType === 'mobile' ? "text-sm" : "text-base"
          )}>{product.description}</p>
          
          <div className={cn(
            "flex items-center gap-4",
            deviceType === 'mobile' ? "flex-col items-start gap-3" : "flex-row"
          )}>
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={cn(
                      deviceType === 'mobile' ? "h-3 w-3" : "h-4 w-4",
                      i < Math.floor(product.rating) ? 'fill-warning text-warning' : 'text-muted-foreground'
                    )} 
                  />
                ))}
              </div>
              <span className={cn(
                "font-medium",
                deviceType === 'mobile' ? "text-sm" : "text-base"
              )}>{product.rating}</span>
              <span className={cn(
                "text-muted-foreground",
                deviceType === 'mobile' ? "text-xs" : "text-sm"
              )}>({product.reviewCount} reviews)</span>
            </div>
            <div className={cn(
              "flex gap-2",
              deviceType === 'mobile' ? "flex-col" : "flex-row"
            )}>
              <Button 
                variant="link" 
                size="sm" 
                className={cn(
                  "p-0 h-auto",
                  deviceType === 'mobile' && "text-sm"
                )}
              >
                Size Guide
              </Button>
              <Button 
                variant="link" 
                size="sm" 
                className={cn(
                  "p-0 h-auto",
                  deviceType === 'mobile' && "text-sm"
                )}
              >
                Reviews
              </Button>
            </div>
          </div>
        </div>

        <Separator />

        {/* Responsive Quantity Selection */}
        <div className="space-y-3">
          <div className={cn(
            "flex items-center justify-between",
            deviceType === 'mobile' ? "flex-col items-start gap-3" : "flex-row"
          )}>
            <label className={cn(
              "font-medium",
              deviceType === 'mobile' ? "text-base" : "text-sm"
            )}>Quantity</label>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= product.minQuantity}
                className={cn(
                  "h-10 w-10",
                  deviceType === 'mobile' && "h-12 w-12" // Larger touch target
                )}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className={cn(
                "text-center font-medium",
                deviceType === 'mobile' ? "w-16 text-lg" : "w-12 text-base"
              )}>{quantity}</span>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.maxQuantity}
                className={cn(
                  "h-10 w-10",
                  deviceType === 'mobile' && "h-12 w-12" // Larger touch target
                )}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className={cn(
            "text-muted-foreground",
            deviceType === 'mobile' ? "text-sm" : "text-xs"
          )}>
            Min: {product.minQuantity} • Max: {product.maxQuantity}
          </p>
        </div>

        <Separator />

        {/* Add-ons */}
        <div className="space-y-4">
          <h3 className="font-medium">Customization Options</h3>
          
          {product.addOns?.map((addOn) => (
            <div key={addOn.id} className="space-y-2">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id={addOn.id}
                  checked={selectedAddOns[addOn.id] || false}
                  onCheckedChange={() => handleAddOnToggle(addOn.id)}
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <label htmlFor={addOn.id} className="font-medium cursor-pointer">
                      {addOn.label}
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">
                        ₹{addOn.price}{addOn.unit && `/${addOn.unit}`}
                      </span>
                      {addOn.minQty && (
                        <span className="text-xs text-muted-foreground">Min {addOn.minQty}</span>
                      )}
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{addOn.description}</p>
                </div>
              </div>
              
              {addOn.id === "message" && selectedAddOns[addOn.id] && (
                <Textarea
                  placeholder="Enter your personal message..."
                  value={personalMessage}
                  onChange={(e) => setPersonalMessage(e.target.value)}
                  maxLength={addOn.maxChars}
                  className="mt-2"
                />
              )}
            </div>
          ))}
        </div>

        <Separator />

        {/* Specifications */}
        <Collapsible open={isSpecsOpen} onOpenChange={setIsSpecsOpen}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-0">
              <span className="font-medium">Specifications</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${isSpecsOpen ? 'rotate-180' : ''}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2 mt-3">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between text-sm">
                <span className="text-muted-foreground capitalize">{key}:</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>

        <Separator />

        {/* Delivery Info */}
        <div className="space-y-3">
          <h3 className="font-medium">Delivery & Returns</h3>
          <div className="flex items-center gap-2 text-sm">
            <Truck className="h-4 w-4 text-primary" />
            <span>Delivers in {product.delivery.time}</span>
            {product.delivery.free && (
              <Badge variant="secondary" className="text-xs">Free</Badge>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <RefreshCw className="h-4 w-4 text-success" />
            <span>Free returns within 7 days</span>
          </div>
          <Button variant="link" size="sm" className="p-0 h-auto text-left justify-start">
            Check delivery pincode
          </Button>
        </div>
      </div>

      {/* Responsive Bottom Actions */}
      <div className={getBottomActionsClasses()}>
        <div className={cn(
          "flex items-center justify-between",
          deviceType === 'mobile' ? "flex-col items-start gap-3" : "flex-row"
        )}>
          <div>
            <p className={cn(
              "text-muted-foreground",
              deviceType === 'mobile' ? "text-sm" : "text-xs"
            )}>Total Price</p>
            <p className={cn(
              "font-bold text-primary",
              deviceType === 'mobile' ? "text-2xl" : "text-xl"
            )}>₹{calculateTotalPrice()}</p>
          </div>
          <div className={cn(
            "flex gap-2",
            deviceType === 'mobile' ? "self-end" : ""
          )}>
            <Button 
              variant="ghost" 
              size="icon"
              className={cn(
                "h-10 w-10",
                deviceType === 'mobile' && "h-12 w-12" // Larger touch target
              )}
            >
              <Heart className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className={cn(
                "h-10 w-10",
                deviceType === 'mobile' && "h-12 w-12" // Larger touch target
              )}
            >
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className={cn(
          "flex gap-3",
          deviceType === 'mobile' ? "flex-col" : "flex-row"
        )}>
          <Button 
            variant="outline" 
            className={cn(
              "flex-1",
              deviceType === 'mobile' && "h-14 text-base font-semibold" // Larger mobile button
            )}
            onClick={handleAddToCart}
          >
            ADD TO CART
          </Button>
          <Button 
            className={cn(
              "flex-1",
              deviceType === 'mobile' && "h-14 text-base font-semibold" // Larger mobile button
            )}
            onClick={handleBuyNow}
          >
            BUY NOW
          </Button>
        </div>
      </div>
    </div>
  );
}