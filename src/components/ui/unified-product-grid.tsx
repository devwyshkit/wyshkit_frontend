import { cn } from "@/lib/utils";
import { UnifiedProductCard } from "./unified-product-card";
import { Product, ProductGridProps, ProductCardVariant } from "@/types/product";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Unified Product Grid - WYSHKIT Customer UI
// Single component handling all product grid layouts and variants
// Replaces: ModernProductGrid and related grid components

export const UnifiedProductGrid = ({
  products,
  variant = "grid",
  features = {},
  onProductClick,
  onQuickView,
  density = "comfortable",
  className,
  showFilters = false,
  showSorting = false,
  loading = false
}: ProductGridProps) => {
  
  const getGridClasses = () => {
    if (variant === "list") {
      return "grid grid-cols-1 gap-4";
    }
    
    // Modern responsive grid system
    const baseClasses = "grid gap-4";
    
    switch (density) {
      case "compact":
        return cn(baseClasses, "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7");
      case "comfortable":
        return cn(baseClasses, "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6");
      case "spacious":
        return cn(baseClasses, "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5");
      default:
        return cn(baseClasses, "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6");
    }
  };

  if (loading) {
    return (
      <div className={cn(getGridClasses(), className)}>
        {[...Array(12)].map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="aspect-square bg-muted rounded-lg mb-3" />
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-1/2" />
              <div className="h-6 bg-muted rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Grid Header - Optional */}
      {(showFilters || showSorting) && (
        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-4">
            {showFilters && (
              <div className="text-sm text-muted-foreground">
                {products?.length} products found
              </div>
            )}
          </div>
          {showSorting && (
            <div className="text-sm text-muted-foreground">
              Sort by: Relevance
            </div>
          )}
        </div>
      )}

      {/* Product Grid */}
      <div className={cn(getGridClasses(), className)}>
        {products?.map((product) => (
          <UnifiedProductCard
            key={product.id}
            product={product}
            variant={variant as ProductCardVariant}
            features={features}
            onProductClick={onProductClick}
            onQuickView={onQuickView}
          />
        ))}
      </div>

      {/* Empty State */}
      {products?.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-muted-foreground">
            <div className="text-lg font-medium mb-2">No products found</div>
            <div className="text-sm">Try adjusting your search or filters</div>
          </div>
        </div>
      )}
    </div>
  );
};

// Grid Density Presets for different use cases
export const GridDensityPresets = {
  // Mobile-first, maximum products per row
  mobile: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6",
  
  // Balanced view for most screens
  balanced: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6",
  
  // Spacious view for premium products
  spacious: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5",
  
  // Compact view for quick browsing
  compact: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7"
} as const;

// Export default for easy importing
export default UnifiedProductGrid;
