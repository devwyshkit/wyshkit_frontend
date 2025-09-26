import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Plus, Minus, Trash2, Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/hooks/use-toast";

// Modern Cart Component - 2024 E-commerce Standards
// Following Amazon, Myntra, Flipkart quick commerce patterns

interface ModernCartProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    vendor: {
      id: string;
      name: string;
    };
    minQuantity?: number;
    inStock: boolean;
  };
  onProductClick?: () => void;
  onQuickView?: () => void;
  variant?: "floating" | "inline" | "mini";
  className?: string;
}

export const ModernCart = ({
  product,
  onProductClick,
  onQuickView,
  variant = "inline",
  className
}: ModernCartProps) => {
  const [quantity, setQuantity] = useState(product.minQuantity || 1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItem, removeItem, updateQuantity, isLoading } = useCart();

  const handleAddToCart = async () => {
    if (!product.inStock) return;
    
    try {
      await addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        vendorId: product.vendor.id,
        image: product.image,
        customization: undefined
      });

      toast({
        title: "Added to cart",
        description: `${product.name} (${quantity} pcs) added to cart`,
      });
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < (product.minQuantity || 1)) return;
    if (newQuantity > 99) return;
    setQuantity(newQuantity);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: product.name,
    });
  };

  if (variant === "floating") {
    return (
      <div className={cn("fixed bottom-20 right-4 z-50", className)}>
        <Button
          onClick={handleAddToCart}
          disabled={isLoading || !product.inStock}
          className="h-14 w-14 rounded-full shadow-lg bg-primary text-primary-foreground hover:shadow-xl transition-all duration-300 hover:scale-105"
          size="icon"
          aria-label="Add to cart"
        >
          <ShoppingCart className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  if (variant === "mini") {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Button
          size="sm"
          onClick={handleAddToCart}
          disabled={isLoading || !product.inStock}
          className="h-8 px-3 text-xs"
        >
          <ShoppingCart className="h-3 w-3 mr-1" />
          Add
        </Button>
        
        <Button
          size="sm"
          variant="outline"
          onClick={toggleWishlist}
          className="h-8 w-8 p-0"
        >
          <Heart className={cn("h-3 w-3", isWishlisted && "fill-destructive text-destructive")} />
        </Button>
      </div>
    );
  }

  // Inline variant (default)
  return (
    <Card className={cn("group cursor-pointer border transition-all duration-200 hover:shadow-lg", className)}>
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-muted rounded-t-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Quick Actions */}
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-white/90 backdrop-blur border shadow-sm"
              onClick={toggleWishlist}
            >
              <Heart className={cn("h-4 w-4", isWishlisted && "fill-destructive text-destructive")} />
            </Button>
            
            {onQuickView && (
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 bg-white/90 backdrop-blur border shadow-sm"
                onClick={onQuickView}
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Product Info */}
        <div className="p-3 space-y-3">
          {/* Product Name */}
          <h3 className="font-medium text-sm leading-tight line-clamp-2 h-10 overflow-hidden">
            {product.name}
          </h3>
          
          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="font-semibold text-lg text-primary">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.vendor.name}
            </span>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-2">
            <div className="flex items-center border rounded-md">
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0"
                onClick={() => handleQuantityChange(quantity - 1)}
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
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= 99}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            
            <Button
              size="sm"
              onClick={handleAddToCart}
              disabled={isLoading || !product.inStock}
              className="flex-1 h-8 text-xs"
            >
              <ShoppingCart className="h-3 w-3 mr-1" />
              Add to Cart
            </Button>
          </div>

          {/* MOQ Notice */}
          {product.minQuantity && product.minQuantity > 1 && (
            <div className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded text-center">
              Min {product.minQuantity} for customization
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// Quick Add Cart - For instant purchases
export const QuickAddCart = ({ product, onAdd }: { product: any; onAdd: (quantity: number) => void }) => {
  const [quantity, setQuantity] = useState(product.minQuantity || 1);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center border rounded-md">
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0"
          onClick={() => setQuantity(Math.max(product.minQuantity || 1, quantity - 1))}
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
          onClick={() => setQuantity(quantity + 1)}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
      
      <Button
        size="sm"
        onClick={() => onAdd(quantity)}
        className="h-8 px-4 text-xs"
      >
        <ShoppingCart className="h-3 w-3 mr-1" />
        Add
      </Button>
    </div>
  );
};
