import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Preview, ImagePreview } from '@/components/ui/preview';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';

interface ProductPreviewProps {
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
}

export const ProductPreview: React.FC<ProductPreviewProps> = ({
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
  onToggleWishlist
}) => {
  const discountPercentage = originalPrice ? 
    Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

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

  const previewContent = (
    <Card className="w-full max-w-md">
      <CardHeader>
        <ImagePreview
          src={image}
          alt={title}
          title={title}
        />
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          {category && (
            <Badge variant="outline" className="text-xs">
              {category}
            </Badge>
          )}
          
          <CardTitle className="text-lg">{title}</CardTitle>
          
          {description && (
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          )}
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">by</span>
            <span className="text-sm font-medium">{vendor.name}</span>
          </div>
          
          {rating > 0 && (
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(rating) ? 'fill-accent text-accent' : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {rating.toFixed(1)} ({reviewCount})
              </span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary">
              ${price.toFixed(2)}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
            {discountPercentage > 0 && (
              <Badge variant="destructive" className="text-xs">
                -{discountPercentage}%
              </Badge>
            )}
          </div>
          
          <div className={`text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </div>
          
          <div className="flex gap-2 pt-2">
            <Button
              variant="default"
              size="sm"
              className="flex-1"
              disabled={status === 'out-of-stock'}
              onClick={() => onAddToCart?.(id)}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onToggleWishlist?.(id)}
            >
              <Heart 
                className={`h-4 w-4 ${
                  isWishlisted ? 'fill-destructive text-destructive' : 'text-muted-foreground'
                }`} 
              />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Preview
      title={`Product Preview: ${title}`}
      description="Preview this product before adding to cart"
      trigger={
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4 mr-2" />
          Preview Product
        </Button>
      }
    >
      {previewContent}
    </Preview>
  );
};