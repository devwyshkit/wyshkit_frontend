import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { VendorCarousel } from "@/components/ui/vendor-carousel";
import { UnifiedProductCard } from "@/components/ui/unified-product-card";
import { UnifiedProductGrid } from "@/components/ui/unified-product-grid";
import { HorizontalScroll } from "@/components/ui/horizontal-scroll";
import { RecentlyViewed, addToRecentlyViewed } from "@/components/ui/recently-viewed";
import { GlobalSearch } from "@/components/ui/global-search";
import { OccasionGrid } from "@/components/ui/occasion-grid";
import { LiveChat } from "@/components/ui/live-chat";
import { MobileBleedingFix } from "@/components/ui/mobile-bleeding-fix";
import { useLocation } from "@/hooks/useLocation";
import { Search, Gift, Heart, Cake, Shirt, Coffee, Star, Clock, Truck, Shield, Users, Zap, Award, HeartHandshake, Globe, Lock, CheckCircle } from "lucide-react";
import { QuickCommerceMarketing } from '@/components/business/QuickCommerceMarketing';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// WYSHKIT Home Page - Mobile-first discovery & navigation
// Following comprehensive specification from knowledge base
export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const {
    location
  } = useLocation();

  // Mock data following specification patterns
  const heroOffers = [{
    id: 1,
    title: "Corporate Gifts",
    subtitle: "Bulk orders from ₹149/pc",
    image: "/placeholder.svg",
    cta: "Shop Now",
    occasion: "corporate"
  }, {
    id: 2,
    title: "Birthday Special",
    subtitle: "Same day delivery",
    image: "/placeholder.svg",
    cta: "Shop Now",
    occasion: "birthday"
  }, {
    id: 3,
    title: "Festival Offers",
    subtitle: "Up to 50% off hampers",
    image: "/placeholder.svg",
    cta: "Shop Now",
    occasion: "festival"
  }, {
    id: 4,
    title: "Custom Designs",
    subtitle: "Free preview in 2 hours",
    image: "/placeholder.svg",
    cta: "Shop Now",
    occasion: "custom"
  }];
  const quickCategories = [{
    icon: Coffee,
    label: "Mugs",
    category: "mugs"
  }, {
    icon: Shirt,
    label: "T-shirts",
    category: "apparel"
  }, {
    icon: Gift,
    label: "Hampers",
    category: "hampers"
  }, {
    icon: Zap,
    label: "Electronics",
    category: "electronics"
  }, {
    icon: Heart,
    label: "Personal",
    category: "personal"
  }, {
    icon: Cake,
    label: "Birthday",
    category: "birthday"
  }];
  const nearbyVendors = [{
    id: "qg001",
    name: "QuickGifts",
    rating: 4.3,
    reviewCount: 1247,
    deliveryTime: "35 min",
    deliveryFee: 0,
    minOrder: 500,
    categories: ["Mugs", "Frames", "Stationery"],
    topProducts: ["mug1", "frame1", "notebook1"],
    isOpen: true,
    badges: ["Free delivery ₹500+", "Same day"],
    promotions: ["25% off first order"],
    distance: "2.5 km",
    isFollowed: false
  }, {
    id: "og001",
    name: "OfficeGifts",
    rating: 4.6,
    reviewCount: 892,
    deliveryTime: "45 min",
    deliveryFee: 0,
    minOrder: 1000,
    categories: ["T-shirts", "Cards", "Hampers"],
    topProducts: ["tshirt1", "card1", "hamper1"],
    isOpen: true,
    badges: ["Bulk specialist", "Corporate trusted"],
    distance: "3.1 km",
    isFollowed: true
  }, {
    id: "gs001",
    name: "GiftStudio",
    rating: 4.4,
    reviewCount: 634,
    deliveryTime: "1 hour",
    deliveryFee: 25,
    minOrder: 0,
    categories: ["Hampers", "Jewelry", "Flowers"],
    topProducts: ["hamper1", "ring1", "bouquet1"],
    isOpen: true,
    badges: ["Premium quality", "Gift wrapping"],
    distance: "4.2 km",
    isFollowed: false
  }];
  const trendingProducts = [{
    id: "p001",
    name: "Premium Coffee Mug",
    price: 299,
    originalPrice: 399,
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg"],
    rating: 4.5,
    reviewCount: 234,
    vendor: {
      id: "qg001",
      name: "QuickGifts",
      rating: 4.3
    },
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
  }, {
    id: "p002",
    name: "Corporate Cotton T-shirts",
    price: 149,
    originalPrice: 199,
    image: "/placeholder.svg",
    images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
    rating: 4.7,
    reviewCount: 156,
    vendor: {
      id: "og001",
      name: "OfficeGifts",
      rating: 4.6
    },
    deliveryTime: "45 min",
    deliveryFee: 0,
    inStock: true,
    stockCount: 120,
    category: "apparel",
    features: ["100% Cotton", "Custom Print"],
    badges: ["Bulk Available"],
    isCustomizable: true,
    minQuantity: 25,
    returnPolicy: "14 days",
    warranty: "Quality guarantee"
  }, {
    id: "p003",
    name: "Birthday Celebration Hamper",
    price: 1299,
    originalPrice: 1599,
    image: "/placeholder.svg",
    rating: 4.6,
    reviewCount: 89,
    vendor: {
      id: "gs001",
      name: "GiftStudio",
      rating: 4.4
    },
    deliveryTime: "2 hours",
    deliveryFee: 0,
    inStock: true,
    stockCount: 12,
    category: "hampers",
    features: ["Premium Box", "Greeting Card"],
    badges: ["Limited Edition"],
    isCustomizable: false,
    returnPolicy: "No returns",
    warranty: "Fresh guarantee"
  }, {
    id: "p004",
    name: "Personalized Photo Frame",
    price: 599,
    originalPrice: 799,
    image: "/placeholder.svg",
    rating: 4.3,
    reviewCount: 67,
    vendor: {
      id: "qg001",
      name: "QuickGifts",
      rating: 4.3
    },
    deliveryTime: "35 min",
    deliveryFee: 0,
    inStock: true,
    stockCount: 23,
    category: "frames",
    features: ["Wood Frame", "HD Print"],
    badges: ["Custom"],
    isCustomizable: true,
    returnPolicy: "7 days",
    warranty: "Print quality"
  }];
  const trustIndicators = [{
    icon: Zap,
    text: "Free Preview",
    color: "text-primary"
  }, {
    icon: Clock,
    text: "Same Day",
    color: "text-success"
  }, {
    icon: Users,
    text: "1000+ Vendors",
    color: "text-secondary"
  }, {
    icon: Shield,
    text: "Secure Pay",
    color: "text-accent"
  }, {
    icon: Award,
    text: "Quality Assured",
    color: "text-warning"
  }, {
    icon: HeartHandshake,
    text: "Easy Returns",
    color: "text-accent"
  }, {
    icon: Globe,
    text: "Pan India",
    color: "text-accent"
  }];
  const handleSearch = () => {
    if (searchQuery?.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  const handleQuickCategory = (category: string) => {
    navigate(`/search?category=${category}`);
  };
  const handleVendorClick = (vendor: {
    id: string;
  }) => {
    navigate(`/vendor/${vendor.id}`);
  };
  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };
  return (
    <MobileBleedingFix>
      <div className="space-y-4">
        
        {/* Search Bar - Mobile-first, no duplicate location */}
        <div className="px-4 pt-4">
          <GlobalSearch value={searchQuery} onChange={setSearchQuery} onSearch={handleSearch} placeholder="Search gifts, occasions, vendors..." showVoiceSearch={true} showImageSearch={true} />
        </div>

      {/* Hero Carousel - Full clickable banners, mobile-dense */}
      <div className="px-4">
        <Carousel className="w-full">
          <CarouselContent className="-ml-2">
            {heroOffers?.map(offer => <CarouselItem key={offer.id} className="basis-[85%] pl-2 md:basis-1/2 lg:basis-1/3">
                <Card className="cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 bg-gradient-hero border-0 overflow-hidden" onClick={() => navigate(`/search?occasion=${offer.occasion}`)}>
                  <CardContent className="p-0 relative h-32">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-primary opacity-90" />
                    
                    {/* Content */}
                    <div className="relative z-10 p-4 h-full flex flex-col justify-center text-center space-y-1">
                      <div className="h-10 w-10 bg-white/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <Gift className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-white text-sm">{offer.title}</h3>
                      <p className="text-white/90 text-xs">{offer.subtitle}</p>
                    </div>
                    
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </CardContent>
                </Card>
              </CarouselItem>)}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Quick Categories - Enhanced with Occasion Grid */}
      <OccasionGrid onOccasionClick={handleQuickCategory} variant="horizontal" />

      {/* Vendors Near You - Horizontal Carousel */}
      <VendorCarousel title="Vendors near you" vendors={nearbyVendors?.map(vendor => ({
      ...vendor,
      topProducts: [{
        id: 'p1',
        name: 'Coffee Mug',
        price: 299,
        image: '/placeholder.svg'
      }, {
        id: 'p2',
        name: 'Photo Frame',
        price: 599,
        image: '/placeholder.svg'
      }, {
        id: 'p3',
        name: 'T-Shirt',
        price: 149,
        image: '/placeholder.svg'
      }]
    }))} onVendorClick={handleVendorClick} onQuickView={(vendor, e) => {
      e.stopPropagation();
      // Quick view vendor functionality
    }} onViewAll={() => navigate("/vendors")} />

      {/* Trending Products - DLS Unified Product Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-4">
          <h2 className="text-lg font-semibold">Popular right now</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/products/trending")}>
            View All
          </Button>
        </div>
        
        <HorizontalScroll gap="sm" paddingX="md" showArrows cardType="product" snapAlign="start" className="mobile-container-fix">
          {trendingProducts?.map(product => <UnifiedProductCard key={product.id} product={product} onProductClick={product => {
          addToRecentlyViewed(product);
          handleProductClick(product.id);
        }} variant="modern" features={{
          showWishlist: true,
          showQuickView: false,
          showQuantitySelector: true,
          showTrustBadges: false,
          showPriceComparison: false,
          showFeatures: false,
          showVendorInfo: true,
          showDeliveryInfo: true,
          showStockStatus: true,
          showImageNavigation: true,
          showComparison: false,
        }} />)}
        </HorizontalScroll>
       </div>

      {/* Quick Commerce Marketing - Flash Sales & Live Offers */}
      <div className="mt-6">
        <QuickCommerceMarketing className="mb-8" />
      </div>

      {/* Recently Viewed - Enhanced Persistence */}
      <section className="px-4 py-2">
        <RecentlyViewed 
          onProductClick={(product) => {
            handleProductClick(product.id);
            addToRecentlyViewed(product);
          }}
          onClearAll={() => {
            // Analytics: Recently viewed cleared
          }}
          maxItems={8}
        />
      </section>

      {/* Trust Indicators Strip */}
      <div className="px-4">
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="grid grid-cols-3 md:grid-cols-7 gap-4 text-center">
            {trustIndicators?.map((indicator, index) => (
              <div key={index} className="flex flex-col items-center gap-1">
                <indicator.icon className={`h-4 w-4 ${indicator.color}`} />
                <span className="text-xs font-medium text-muted-foreground">{indicator.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      

      {/* Live Chat Support - Global Standard */}
      <LiveChat />
      </div>
    </MobileBleedingFix>
  );
}