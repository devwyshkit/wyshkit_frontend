import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UnifiedProductCard } from "@/components/ui/unified-product-card";
import { WishlistButton } from "@/components/ui/wishlist-button";
import { HorizontalScroll } from "@/components/ui/horizontal-scroll";
import { Heart, ShoppingCart, Trash2, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Global E-commerce Wishlist Page - Amazon/Myntra Standard
// Save for later functionality with sharing and bulk actions

interface WishlistItem {
  productId: string;
  productName: string;
  addedAt: string;
  product?: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    rating: number;
    reviewCount: number;
    vendor: {
      id: string;
      name: string;
      rating: number;
    };
    deliveryTime: string;
    deliveryFee: number;
    inStock: boolean;
    stockCount: number;
    category: string;
  };
}

export default function Wishlist() {
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  // Load wishlist from localStorage
  useEffect(() => {
    const loadWishlist = () => {
      try {
        const stored = localStorage.getItem('wyshkit-wishlist');
        if (stored) {
          const items = JSON.parse(stored);
          // Mock product data for wishlist items
          const itemsWithProducts = items?.map((item: WishlistItem) => ({
            ...item,
            product: {
              id: item.productId,
              name: item.productName,
              price: Math.floor(Math.random() * 1000) + 200,
              originalPrice: Math.floor(Math.random() * 1500) + 400,
              image: "/placeholder.svg",
              rating: 4.0 + Math.random(),
              reviewCount: Math.floor(Math.random() * 500) + 50,
              vendor: {
                id: "vendor1",
                name: "QuickGifts",
                rating: 4.3
              },
              deliveryTime: "35 min",
              deliveryFee: 0,
              inStock: Math.random() > 0.1,
              stockCount: Math.floor(Math.random() * 100) + 10,
              category: "gifts"
            }
          }));
          setWishlistItems(itemsWithProducts);
        }
      } catch (error) {
        console.error('Failed to load wishlist:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadWishlist();
  }, []);

  const handleRemoveItem = (productId: string) => {
    const updated = wishlistItems?.filter(item => item.productId !== productId);
    setWishlistItems(updated);
    
    // Update localStorage
    const storageItems = updated?.map(({ product, ...item }) => item);
    localStorage.setItem('wyshkit-wishlist', JSON.stringify(storageItems));
    
    toast({
      title: "Removed from wishlist",
      description: "Item has been removed from your saved items",
    });
  };

  const handleClearAll = () => {
    setWishlistItems([]);
    localStorage.removeItem('wyshkit-wishlist');
    toast({
      title: "Wishlist cleared",
      description: "All items have been removed from your wishlist",
    });
  };

  const handleBulkAddToCart = () => {
    if (selectedItems.size === 0) {
      toast({
        title: "No items selected",
        description: "Please select items to add to cart",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Added to cart",
      description: `${selectedItems.size} items added to your cart`,
    });
    
    setSelectedItems(new Set());
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/wishlist/shared`;
    if (navigator.share) {
      navigator.share({
        title: 'My Wyshkit Wishlist',
        text: 'Check out my saved items on Wyshkit',
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied",
        description: "Wishlist link copied to clipboard",
      });
    }
  };

  const toggleItemSelection = (productId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedItems(newSelected);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-48" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (wishlistItems?.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="max-w-md mx-auto">
          <Heart className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-2xl font-bold mb-4">Your wishlist is empty</h1>
          <p className="text-muted-foreground mb-6">
            Save items you love to easily find them later. Your saved items will appear here.
          </p>
          <Button onClick={() => navigate("/")} size="lg">
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Heart className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">My Wishlist</h1>
          <Badge variant="secondary">{wishlistItems?.length} items</Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={handleClearAll}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Bulk Actions */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedItems.size === wishlistItems?.length && wishlistItems?.length > 0}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedItems(new Set(wishlistItems?.map(item => item.productId)));
                  } else {
                    setSelectedItems(new Set());
                  }
                }}
                className="rounded border-border"
              />
              <span className="text-sm text-muted-foreground">
                {selectedItems.size > 0 
                  ? `${selectedItems.size} of ${wishlistItems?.length} selected`
                  : "Select all items"
                }
              </span>
            </div>
            
            {selectedItems.size > 0 && (
              <Button onClick={handleBulkAddToCart}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add Selected to Cart ({selectedItems.size})
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Wishlist Items */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlistItems?.map((item) => (
          <div key={item.productId} className="relative group">
            {/* Selection Checkbox */}
            <div className="absolute top-2 left-2 z-10">
              <input
                type="checkbox"
                checked={selectedItems.has(item.productId)}
                onChange={() => toggleItemSelection(item.productId)}
                className="rounded border-border bg-white/90"
              />
            </div>

            {/* Product Card */}
            {item.product && (
              <UnifiedProductCard
                product={{
                  ...item.product,
                  trustBadges: []
                }}
                onProductClick={(product) => navigate(`/product/${product.id}`)}
                variant="grid"
                features={{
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
                }}
              />
            )}

            {/* Remove Button */}
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <WishlistButton
                productId={item.productId}
                productName={item.productName}
                isWishlisted={true}
                onToggle={() => handleRemoveItem(item.productId)}
                variant="icon"
                size="sm"
              />
            </div>

            {/* Added Date */}
            <div className="mt-2 text-xs text-muted-foreground text-center">
              Added {new Date(item.addedAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">You might also like</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <HorizontalScroll 
            gap="sm" 
            paddingX="md"
            cardType="product"
            snapAlign="start"
          >
            {/* Mock recommended products */}
            {[...Array(6)].map((_, index) => (
              <ProductCard
                key={index}
                product={{
                  id: `rec-${index}`,
                  name: `Recommended Gift ${index + 1}`,
                  price: 299 + index * 100,
                  originalPrice: 399 + index * 100,
                  image: "/placeholder.svg",
                  rating: 4.0 + Math.random(),
                  reviewCount: 100 + index * 20,
                  vendor: {
                    id: "vendor1",
                    name: "QuickGifts",
                    rating: 4.3
                  },
                  deliveryTime: "35 min",
                  deliveryFee: 0,
                  inStock: true,
                  stockCount: 50,
                  category: "gifts",
                  trustBadges: []
                }}
                onProductClick={(product) => navigate(`/product/${product.id}`)}
                variant="grid"
                showComparison={false}
              />
            ))}
          </HorizontalScroll>
        </CardContent>
      </Card>
    </div>
  );
}