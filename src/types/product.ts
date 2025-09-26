// Unified Product Types - WYSHKIT Customer UI
// Single source of truth for all product-related interfaces

export interface Vendor {
  id: string;
  name: string;
  rating: number;
  distance?: string;
  preparationTime?: string;
  deliveryTime?: string;
  deliveryFee?: number;
  isOpen?: boolean;
  badges?: string[];
  categories?: string[];
  topProducts?: string[];
  promotions?: string[];
  deliveryPartner?: string;
  minOrder?: number;
  isFollowed?: boolean;
  coverImage?: string;
}

export interface TrustBadge {
  type: "security" | "quality" | "delivery" | "support" | "social" | "certification";
  text: string;
  verified?: boolean;
  rating?: number;
  count?: number;
}

export interface PriceHistory {
  period: string;
  trend: "up" | "down" | "stable";
  percentage: number;
}

export interface MarketPrice {
  vendor: string;
  price: number;
  availability: "available" | "out_of_stock" | "limited";
}

export interface BulkPrice {
  minQty: number;
  price: number;
}

export interface AddOn {
  id: string;
  label: string;
  price: number;
  unit?: string;
  minQty?: number;
  maxChars?: number;
  description: string;
}

export interface ProductSpecifications {
  material?: string;
  weight?: string;
  care?: string;
  brand?: string;
  origin?: string;
  certification?: string;
  [key: string]: string | undefined;
}

export interface DeliveryInfo {
  time: string;
  free: boolean;
  pincode: boolean;
  expressAvailable?: boolean;
  deliveryDate?: string;
}

// Core Product Interface - Single source of truth
export interface Product {
  // Core properties (always present)
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviewCount: number;
  vendor: Vendor;
  inStock: boolean;
  category: string;
  
  // Optional properties (feature flags)
  originalPrice?: number;
  discount?: number;
  images?: string[];
  badges?: string[];
  features?: string[];
  trustBadges?: TrustBadge[];
  priceHistory?: PriceHistory;
  marketPrices?: MarketPrice[];
  bulkPrice?: BulkPrice;
  addOns?: AddOn[];
  specifications?: ProductSpecifications;
  delivery?: DeliveryInfo;
  
  // UI state properties
  isWishlisted?: boolean;
  isCustomizable?: boolean;
  minQuantity?: number;
  maxQuantity?: number;
  stockCount?: number;
  deliveryTime?: string;
  deliveryFee?: number;
  returnPolicy?: string;
  warranty?: string;
  tags?: string[];
  viewedAt?: Date;
}

// Product Card Variants
export type ProductCardVariant = 'compact' | 'detailed' | 'modern' | 'grid' | 'list';

// Product Card Features Configuration
export interface ProductCardFeatures {
  showWishlist?: boolean;
  showQuickView?: boolean;
  showQuantitySelector?: boolean;
  showTrustBadges?: boolean;
  showPriceComparison?: boolean;
  showFeatures?: boolean;
  showVendorInfo?: boolean;
  showDeliveryInfo?: boolean;
  showStockStatus?: boolean;
  showImageNavigation?: boolean;
  showComparison?: boolean;
}

// Product Card Props
export interface ProductCardProps {
  product: Product;
  variant?: ProductCardVariant;
  features?: ProductCardFeatures;
  onProductClick: (product: Product) => void;
  onQuickView?: (product: Product, e: React.MouseEvent) => void;
  onWishlistToggle?: (product: Product, isWishlisted: boolean) => void;
  onAddToCart?: (product: Product, quantity: number) => void;
  className?: string;
}

// Product Grid Props
export interface ProductGridProps {
  products: Product[];
  variant?: ProductCardVariant;
  features?: ProductCardFeatures;
  onProductClick: (product: Product) => void;
  onQuickView?: (product: Product, e: React.MouseEvent) => void;
  density?: "compact" | "comfortable" | "spacious";
  className?: string;
  showFilters?: boolean;
  showSorting?: boolean;
  loading?: boolean;
}

// Recently Viewed Product (extends Product with timestamp)
export interface RecentlyViewedProduct extends Product {
  viewedAt: Date;
}

// Product Search/Filter Types
export interface ProductFilters {
  category?: string[];
  priceRange?: [number, number];
  rating?: number;
  vendor?: string[];
  inStock?: boolean;
  customizable?: boolean;
  deliveryTime?: string[];
  badges?: string[];
}

export interface ProductSortOptions {
  field: 'price' | 'rating' | 'name' | 'relevance' | 'newest' | 'popularity';
  direction: 'asc' | 'desc';
}

// Product Comparison Types
export interface ProductComparison {
  products: Product[];
  maxProducts: number;
  features: string[];
}

// Product Wishlist Types
export interface WishlistItem extends Product {
  addedAt: Date;
  notes?: string;
}

// Product Cart Types (extends Product with cart-specific properties)
export interface CartItem extends Product {
  cartId: string;
  quantity: number;
  customization?: {
    quantity: number;
    addOns: Record<string, boolean>;
    message?: string;
  };
  addedAt: Date;
}

// Product Analytics Types
export interface ProductAnalytics {
  views: number;
  clicks: number;
  addToCart: number;
  purchases: number;
  wishlistAdds: number;
  conversionRate: number;
  avgRating: number;
  reviewCount: number;
}

// Product SEO Types
export interface ProductSEO {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogImage: string;
  structuredData: Record<string, any>;
}

// Export all types for easy importing
export type {
  Product,
  ProductCardVariant,
  ProductCardFeatures,
  ProductCardProps,
  ProductGridProps,
  RecentlyViewedProduct,
  ProductFilters,
  ProductSortOptions,
  ProductComparison,
  WishlistItem,
  CartItem,
  ProductAnalytics,
  ProductSEO,
  Vendor,
  TrustBadge,
  PriceHistory,
  MarketPrice,
  BulkPrice,
  AddOn,
  ProductSpecifications,
  DeliveryInfo
};
