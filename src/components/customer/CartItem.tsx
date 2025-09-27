import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CartItemProps {
  id: string;
  title: string;
  description?: string;
  price: number;
  originalPrice?: number;
  image: string;
  vendor: {
    name: string;
    avatar?: string;
  };
  quantity: number;
  maxQuantity?: number;
  isWishlisted?: boolean;
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
  onMoveToWishlist?: (id: string) => void;
  className?: string;
}

export const CartItem: React.FC<CartItemProps> = ({
  id,
  title,
  description,
  price,
  originalPrice,
  image,
  vendor,
  quantity,
  maxQuantity = 99,
  isWishlisted = false,
  onQuantityChange,
  onRemove,
  onMoveToWishlist,
  className
}) => {
  const discountPercentage = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const totalPrice = price * quantity;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= maxQuantity) {
      onQuantityChange?.(id, newQuantity);
    }
  };

  const handleQuantityInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) {
      handleQuantityChange(value);
    }
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="relative flex-shrink-0">
            <img
              src={image}
              alt={title}
              className="w-20 h-20 object-cover rounded-lg"
            />
            {discountPercentage > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -left-2 text-xs px-1 py-0"
              >
                -{discountPercentage}%
              </Badge>
            )}
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <div className="space-y-2">
              {/* Title */}
              <h3 className="font-semibold text-sm leading-tight line-clamp-2">
                {title}
              </h3>

              {/* Description */}
              {description && (
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {description}
                </p>
              )}

              {/* Vendor */}
              <div className="flex items-center gap-1">
                <span className="text-xs text-muted-foreground">by</span>
                <span className="text-xs font-medium">{vendor.name}</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2">
                <span className="font-bold text-primary">
                  ${price.toFixed(2)}
                </span>
                {originalPrice && originalPrice > price && (
                  <span className="text-xs text-muted-foreground line-through">
                    ${originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quantity and Actions */}
          <div className="flex flex-col items-end justify-between">
            {/* Quantity Controls */}
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0"
                disabled={quantity <= 1}
                onClick={() => handleQuantityChange(quantity - 1)}
              >
                <Minus className="h-3 w-3" />
              </Button>
              
              <Input
                type="number"
                value={quantity}
                onChange={handleQuantityInputChange}
                className="w-12 h-8 text-center text-sm"
                min={1}
                max={maxQuantity}
              />
              
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0"
                disabled={quantity >= maxQuantity}
                onClick={() => handleQuantityChange(quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            {/* Total Price */}
            <div className="text-right">
              <div className="text-sm font-bold text-primary">
                ${totalPrice.toFixed(2)}
              </div>
              {quantity > 1 && (
                <div className="text-xs text-muted-foreground">
                  ${price.toFixed(2)} each
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => onMoveToWishlist?.(id)}
                title={isWishlisted ? "Remove from Wishlist" : "Move to Wishlist"}
              >
                <Heart 
                  className={cn(
                    "h-3 w-3",
                    isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"
                  )} 
                />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                onClick={() => onRemove?.(id)}
                title="Remove from Cart"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
