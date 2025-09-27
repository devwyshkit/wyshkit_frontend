import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, Eye, ShoppingCart, Plus, Minus, Zap, Truck, Shield, AlertCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/hooks/use-toast";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  Product, 
  ProductCardProps, 
  ProductCardVariant, 
  ProductCardFeatures 
} from "@/types/product";

// Unified Product Card - WYSHKIT Customer UI
// Single component handling all product card variants and features
// Replaces: ProductCard, ModernProductCard, and related components

const DEFAULT_FEATURES: ProductCardFeatures = {
  showWishlist: true,
  showQuickView: false,
  showQuantitySelector: false,
  showTrustBadges: false,
  showPriceComparison: false,
  showFeatures: false,
  showVendorInfo: true,
  showDeliveryInfo: true,
  showStockStatus: true,
  showImageNavigation: true,
  showComparison: false,
};

const VARIANT_FEATURES: Record<ProductCardVariant, ProductCardFeatures> = {
  compact: {
    showWishlist: true,
    showQuickView: false,
    showQuantitySelector: false,
    showTrustBadges: false,
    showPriceComparison: false,
    showFeatures: false,
    showVendorInfo: true,
    showDeliveryInfo: true,
    showStockStatus: true,
    showImageNavigation: false,
    showComparison: false,
  },
  detailed: {
    showWishlist: true,
    showQuickView: true,
    showQuantitySelector: false,
    showTrustBadges: true,
    showPriceComparison: true,
    showFeatures: true,
    showVendorInfo: true,
    showDeliveryInfo: true,
    showStockStatus: true,
    showImageNavigation: true,
    showComparison: true,
  },
  modern: {
    showWishlist: true,
    showQuickView: true,
    showQuantitySelector: true,
    showTrustBadges: false,
    showPriceComparison: false,
    showFeatures: false,
    showVendorInfo: true,
    showDeliveryInfo: true,
    showStockStatus: true,
    showImageNavigation: true,
    showComparison: false,
  },
  grid: {
    showWishlist: true,
    showQuickView: false,
    showQuantitySelector: false,
    showTrustBadges: false,
    showPriceComparison: false,
    showFeatures: false,
    showVendorInfo: true,
    showDeliveryInfo: true,
    showStockStatus: true,
    showImageNavigation: false,
    showComparison: false,
  },
  list: {
    showWishlist: true,
    showQuickView: true,
    showQuantitySelector: false,
    showTrustBadges: false,
    showPriceComparison: false,
    showFeatures: false,
    showVendorInfo: true,
    showDeliveryInfo: true,
    showStockStatus: true,
    showImageNavigation: false,
    showComparison: false,
  },
};

export const UnifiedProductCard = ({ 
  product, 
  variant = 'grid',
  features = {},
  onProductClick, 
  onQuickView,
  onWishlistToggle,
  onAddToCart,
  className 
}: ProductCardProps) => {
  // Merge variant features with custom features
  const mergedFeatures = { ...DEFAULT_FEATURES, ...VARIANT_FEATURES[variant], ...features };
  
  const [isWishlisted, setIsWishlisted] = useState(product.isWishlisted || false);
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(product.minQuantity || 1);
  const [showQuantitySelector, setShowQuantitySelector] = useState(false);
  const { addItem, isLoading } = useCart();

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newWishlistState = !isWishlisted;
    setIsWishlisted(newWishlistState);
    
    onWishlistToggle?.(product, newWishlistState);
    
    toast({
      title: newWishlistState ? "Added to wishlist" : "Removed from wishlist",
      description: product.name,
    });
  };

  const handleAddToCart = async (e: React.MouseEvent, customQuantity?: number) => {
    e.stopPropagation();
    
    if (!product.inStock) return;
    
    const addQuantity = customQuantity || quantity;
    
    try {
      await addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: addQuantity,
        vendorId: product.vendor.id,
        image: product.image,
        customization: undefined
      });

      onAddToCart?.(product, addQuantity);

      toast({
        title: "Added to cart",
        description: `${product.name} (${addQuantity} pcs) added to cart`,
      });
      
      // Reset quantity after successful add
      setQuantity(product.minQuantity || 1);
      setShowQuantitySelector(false);
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleImageHover = (index: number) => {
    if (product.images && product.images?.length > 1) {
      setImageIndex(index);
    }
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : product.discount;

  const isBulkProduct = product.minQuantity && product.minQuantity > 1;
  const isSingleProduct = !product.minQuantity || product.minQuantity === 1;

  // Get card classes based on variant
  const getCardClasses = () => {
    const baseClasses = "group cursor-pointer border transition-all duration-200 hover:shadow-lg hover:-translate-y-1";
    const variantClasses = {
      compact: "h-fit",
      detailed: "h-fit",
      modern: "h-fit",
      grid: "h-fit",
      list: "flex-row h-fit"
    };
    
    return cn(
      baseClasses,
      !product.inStock && "opacity-60",
      variantClasses[variant],
      className
    );
  };

  // Get image container classes
  const getImageClasses = () => {
    const baseClasses = "relative overflow-hidden bg-muted";
    const variantClasses = {
      compact: "aspect-square rounded-t-lg",
      detailed: "aspect-square rounded-t-lg",
      modern: "aspect-square rounded-t-lg",
      grid: "aspect-square rounded-t-lg",
      list: "w-24 h-24 rounded-l-lg flex-shrink-0"
    };
    
    return cn(baseClasses, variantClasses[variant]);
  };

  // Get content classes
  const getContentClasses = () => {
    const baseClasses = "space-y-2";
    const variantClasses = {
      compact: "p-3",
      detailed: "p-3",
      modern: "p-3",
      grid: "p-3",
      list: "p-3 flex-1"
    };
    
    return cn(baseClasses, variantClasses[variant]);
  };

  return (
    <Card className={getCardClasses()} onClick={() => onProductClick(product)}>
      <CardContent className={cn("p-0", variant === "list" && "flex")}>
        {/* Image Container */}
        <div className={getImageClasses()}>
          <img
            src={product.images?.[imageIndex] || product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            width={400}
            height={400}
          />
          
          {/* Image Navigation Dots */}
          {mergedFeatures.showImageNavigation && product.images && product.images?.length > 1 && variant !== "list" && (
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
              {product.images?.map((_, index) => (
                <button
                  key={index}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-colors",
                    index === imageIndex ? "bg-white" : "bg-white/50"
                  )}
                  onMouseEnter={() => handleImageHover(index)}
                  aria-label={`View image ${index + 1}`}
                  title={`View image ${index + 1}`}
                />
              ))}
            </div>
          )}
          
          {/* Badge Container - Top Left */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {/* Discount Badge */}
            {discountPercentage && discountPercentage > 0 && (
              <Badge 
                variant="destructive" 
                className="text-xs px-2 py-1 bg-destructive text-destructive-foreground font-medium shadow-sm"
              >
                {discountPercentage}% OFF
              </Badge>
            )}
            
            {/* Product Badges */}
            {product.badges && product.badges?.length > 0 && (
              <Badge 
                variant="secondary" 
                className="text-xs bg-black/70 text-white border-0 shadow-sm"
              >
                {product.badges[0]}
              </Badge>
            )}

            {/* MOQ Badge for Modern Variant */}
            {variant === 'modern' && isBulkProduct && (
              <div className="w-8 h-8 bg-warning rounded-full flex items-center justify-center shadow-sm" title={`Minimum ${product.minQuantity} pieces for customization`}>
                <Zap className="h-4 w-4 text-warning-foreground" />
              </div>
            )}
          </div>
          
          {/* Quick Actions - Top Right */}
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {mergedFeatures.showWishlist && (
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 bg-white/90 backdrop-blur border shadow-sm"
                onClick={toggleWishlist}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart 
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"
                  )} 
                />
              </Button>
            )}
            
            {mergedFeatures.showQuickView && onQuickView && (
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 bg-white/90 backdrop-blur border shadow-sm"
                onClick={(e) => onQuickView(product, e)}
                aria-label="Quick view"
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}

            {mergedFeatures.showComparison && (
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 bg-white/90 backdrop-blur border shadow-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  toast({ title: "Added to comparison" });
                }}
                aria-label="Add to comparison"
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Stock Status */}
          {mergedFeatures.showStockStatus && !product.inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Badge variant="destructive" className="text-xs">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>
        
        {/* Product Info */}
        <div className={getContentClasses()}>
          {/* Product Name */}
          <h3 className={cn(
            "font-medium text-sm leading-tight line-clamp-2",
            variant === 'modern' ? "h-10 overflow-hidden" : "min-h-[3rem] max-h-[3rem] overflow-hidden"
          )}>
            {product.name}
          </h3>
          
          {/* Price Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-lg text-primary">
                ₹{product.price.toLocaleString()}
                {product.minQuantity && product.minQuantity > 1 && (
                  <span className="text-xs text-muted-foreground ml-1">
                    /{product.minQuantity} pcs
                  </span>
                )}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-accent text-accent" />
              <span className="text-sm font-medium">{product.rating}</span>
              {variant !== 'modern' && (
                <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
              )}
            </div>
          </div>

          {/* MOQ Notice */}
          {isBulkProduct && variant !== 'modern' && (
            <div className="flex items-center gap-1 text-xs text-warning-foreground bg-warning/10 px-2 py-1 rounded">
              <Zap className="h-3 w-3" />
              <span>Min {product.minQuantity} for customization • Singles available</span>
            </div>
          )}
          
          {/* Vendor + Delivery Info */}
          {mergedFeatures.showVendorInfo && mergedFeatures.showDeliveryInfo && (
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <span>{product.vendor.name}</span>
                <Star className="h-2 w-2 fill-accent text-accent" />
                <span>{product.vendor.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Truck className="h-3 w-3" />
                <span>{product.deliveryTime || product.delivery?.time || 'Standard'}</span>
                {product.deliveryFee === 0 && <span className="text-success">• FREE</span>}
              </div>
            </div>
          )}
          
          {/* Trust Indicators */}
          {mergedFeatures.showTrustBadges && (
            <div className="flex items-center gap-2 text-xs">
              {product.returnPolicy && (
                <div className="flex items-center gap-1 text-success">
                  <Shield className="h-3 w-3" />
                  <span>Easy Returns</span>
                </div>
              )}
              {product.warranty && (
                <div className="flex items-center gap-1 text-info">
                  <Shield className="h-3 w-3" />
                  <span>{product.warranty}</span>
                </div>
              )}
            </div>
          )}

          {/* Features */}
          {mergedFeatures.showFeatures && product.features && product.features?.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {product.features?.slice(0, 2).map((feature, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="text-xs h-5 px-2 bg-muted/50"
                >
                  {feature}
                </Badge>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-1">
            {mergedFeatures.showQuantitySelector && showQuantitySelector ? (
              // Quantity Selector Mode (Modern variant)
              <div className="flex flex-col gap-2">
                <div className="flex items-center border rounded-md w-fit mx-auto">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuantity(Math.max(product.minQuantity || 1, quantity - 1));
                    }}
                    disabled={quantity <= (product.minQuantity || 1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                    {quantity}
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuantity(quantity + 1);
                    }}
                    disabled={quantity >= 99}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
                <Button
                  size="sm"
                  onClick={(e) => handleAddToCart(e, quantity)}
                  disabled={isLoading || !product.inStock}
                  className="w-full h-8 text-xs"
                >
                  <ShoppingCart className="h-3 w-3 mr-1" />
                  Add
                </Button>
              </div>
            ) : (
              // Quick Add Mode - Responsive button layout
              <div className="flex flex-col gap-2">
                <Button
                  size="sm"
                  onClick={(e) => handleAddToCart(e)}
                  disabled={isLoading || !product.inStock}
                  className="w-full h-8 text-xs"
                >
                  <ShoppingCart className="h-3 w-3 mr-1" />
                  {isBulkProduct ? "Add Set" : "Add to Cart"}
                </Button>
                
                {/* Secondary Actions Row - Mobile Optimized */}
                <div className="flex flex-col gap-1">
                  {mergedFeatures.showQuantitySelector && isBulkProduct && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowQuantitySelector(true);
                      }}
                      className="w-full h-7 text-xs"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Quantity
                    </Button>
                  )}

                  {product.isCustomizable && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Navigate to customization
                      }}
                      className="w-full h-7 text-xs"
                    >
                      Customize
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* MOQ Notice for Modern Variant */}
          {variant === 'modern' && isBulkProduct && (
            <div className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded text-center">
              Min {product.minQuantity} for customization • Singles available
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Export default for easy importing
export default UnifiedProductCard;
