import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { UnifiedProductGrid } from "@/components/ui/unified-product-grid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Clock, Star } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Products Listing Page - Trending/Popular Products
export default function Products() {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") || "trending";

  const mockProducts = [
    {
      id: "p001",
      name: "Premium Coffee Mug",
      price: 299,
      originalPrice: 399,
      image: "/placeholder.svg",
      images: ["/placeholder.svg"],
      rating: 4.5,
      reviewCount: 234,
      vendor: { id: "qg001", name: "QuickGifts", rating: 4.3 },
      deliveryTime: "35 min",
      deliveryFee: 0,
      inStock: true,
      stockCount: 45,
      category: "mugs",
      features: ["Ceramic", "Dishwasher Safe"],
      badges: ["Bestseller"],
      isCustomizable: false,
      returnPolicy: "7 days",
      warranty: "1 year"
    }
  ];

  const categories = [
    { id: "trending", label: "Trending", icon: TrendingUp },
    { id: "new", label: "New Arrivals", icon: Clock },
    { id: "popular", label: "Most Popular", icon: Star }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex gap-2">
          <Badge variant="outline">{mockProducts?.length} products</Badge>
        </div>
      </div>

      <Tabs value={type} className="w-full">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          {categories?.map((category) => (
            <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
              <category.icon className="h-4 w-4" />
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={type} className="space-y-4">
          <UnifiedProductGrid
            products={mockProducts}
            onProductClick={() => {}}
            variant="grid"
            features={{
              showWishlist: true,
              showQuickView: true,
              showQuantitySelector: false,
              showTrustBadges: false,
              showPriceComparison: false,
              showFeatures: true,
              showVendorInfo: true,
              showDeliveryInfo: true,
              showStockStatus: true,
              showImageNavigation: true,
              showComparison: false,
            }}
            density="comfortable"
            showFilters={true}
            showSorting={true}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}