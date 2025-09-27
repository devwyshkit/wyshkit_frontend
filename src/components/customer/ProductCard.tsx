import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getInitials, safeString } from '@/utils/safe-operations';

interface ProductCardProps {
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
  rating?: number;
  reviewCount?: number;
  category?: string;
  status?: 'in-stock' | 'low-stock' | 'out-of-stock';
  isWishlisted?: boolean;
  onAddToCart?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
  onViewDetails?: (productId: string) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  description,
  price,
  originalPrice,
  image,
  vendor,
  rating = 0,
  reviewCount = 0,
  category,
  status = 'in-stock',
  isWishlisted = false,
  onAddToCart,
  onToggleWishlist,
  onViewDetails,
  className
}) => {
  const discountPercentage = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const getStatusColor = () => {
    switch (status) {
      case 'in-stock': return 'text-success';
      case 'low-stock': return 'text-warning';
      case 'out-of-stock': return 'text-destructive';
      default: return 'text-success';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'in-stock': return 'In Stock';
      case 'low-stock': return 'Low Stock';
      case 'out-of-stock': return 'Out of Stock';
      default: return 'In Stock';
    }
  };

  return (
    <Card className={cn("group hover:shadow-lg transition-all duration-200 cursor-pointer", className)}>
      <CardHeader className="p-0">
        <div className="relative">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover rounded-t-lg"
          />
          {discountPercentage > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute top-2 left-2"
            >
              -{discountPercentage}%
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist?.(id);
            }}
          >
            <Heart 
              className={cn(
                "h-4 w-4",
                isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"
              )} 
            />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Category */}
          {category && (
            <Badge variant="outline" className="text-xs">
              {category}
            </Badge>
          )}

          {/* Title */}
          <CardTitle className="text-lg leading-tight line-clamp-2">
            {title}
          </CardTitle>

          {/* Description */}
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
          )}

          {/* Vendor */}
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={vendor.avatar} alt={vendor.name} />
              <AvatarFallback className="text-xs">
                {getInitials(vendor?.name)}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{safeString(vendor?.name, 'Unknown Vendor')}</span>
          </div>

          {/* Rating */}
          {rating > 0 && (
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-3 w-3",
                      i < Math.floor(rating) ? "fill-accent text-accent" : "text-muted-foreground"
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {rating.toFixed(1)} ({reviewCount})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary">
              ${price.toFixed(2)}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Status */}
          <div className={cn("text-sm font-medium", getStatusColor())}>
            {getStatusText()}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button
              variant="default"
              size="sm"
              className="flex-1"
              disabled={status === 'out-of-stock'}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart?.(id);
              }}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails?.(id);
              }}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
