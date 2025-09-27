import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FilterChip } from "@/components/ui/chip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  ArrowLeft, 
  Search, 
  Star, 
  MessageSquare, 
  Share2, 
  Heart,
  Gift,
  Filter
} from "lucide-react";

// WYSHKIT Vendor Store Page - Browse single vendor catalog
// Following Amazon seller store layout pattern from specification
export default function VendorStore() {
  const { vendorId } = useParams<{ vendorId: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("relevance");

  // Mock vendor data following specification
  const vendor = {
    id: vendorId || "qg001",
    name: "QuickGifts Electronics",
    coverImage: "/placeholder.svg",
    rating: 4.3,
    reviewCount: 1247,
    deliveryTime: "35 mins",
    minOrder: 500,
    description: "Premium electronics and custom gifts",
    isFollowing: false,
    badges: ["Free delivery ₹500+", "Same day available"]
  };

  const filterOptions = [
    { label: "All", value: "all", active: true },
    { label: "Ready Stock", value: "ready", active: false },
    { label: "Custom", value: "custom", active: false },
    { label: "Under ₹500", value: "price-500", active: false }
  ];

  const products = [
    {
      id: "p001",
      name: "Coffee Mug",
      price: 299,
      image: "/placeholder.svg",
      rating: 4.5,
      isReady: true,
      isCustomizable: false
    },
    {
      id: "p002",
      name: "Photo Frame",
      price: 599,
      image: "/placeholder.svg", 
      rating: 4.7,
      isReady: true,
      isCustomizable: true
    },
    {
      id: "p003",
      name: "Bluetooth Speaker",
      price: 1999,
      originalPrice: 2499,
      image: "/placeholder.svg",
      rating: 4.4,
      isReady: true,
      isCustomizable: false
    }
  ];

  const handleFilterToggle = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev?.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const handleFollow = () => {
    // Toggle follow state
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 p-4">
        <div className="flex items-center justify-between mb-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
            className="h-10 w-10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Heart className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Search within vendor */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={`Search in ${vendor.name}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 h-10 bg-muted/50 border-0 rounded-xl"
          />
        </div>
      </div>

      {/* Vendor Header */}
      <div className="p-4 space-y-4">
        {/* Cover Image */}
        <div className="aspect-[3/1] bg-gradient-hero rounded-xl flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-2xl font-bold">{vendor.name}</h1>
            <p className="text-white/90">Premium Quality Gifts</p>
          </div>
        </div>

        {/* Vendor Info */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">{vendor.name}</h2>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span>{vendor.rating}</span>
                  <span>({vendor.reviewCount.toLocaleString()})</span>
                </div>
                <span>•</span>
                <span>{vendor.deliveryTime}</span>
                <span>•</span>
                <span>Min ₹{vendor.minOrder}</span>
              </div>
            </div>
            
            <Button 
              variant={vendor.isFollowing ? "secondary" : "default"} 
              onClick={handleFollow}
            >
              {vendor.isFollowing ? "Following" : "Follow"}
            </Button>
          </div>

          <div className="flex gap-2">
            {vendor.badges?.map((badge, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {badge}
              </Badge>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="flex-1">
              <MessageSquare className="h-4 w-4 mr-2" />
              Contact
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              View All Reviews
            </Button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-[120px] z-10 bg-background border-y border-border/50 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {filterOptions?.map((filter) => (
              <FilterChip
                key={filter.value}
                selected={activeFilters.includes(filter.value)}
                onClick={() => handleFilterToggle(filter.value)}
                className="flex-shrink-0"
              >
                {filter.label}
              </FilterChip>
            ))}
          </div>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32 h-8 text-xs ml-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance" className="text-xs">Popular</SelectItem>
              <SelectItem value="price-low" className="text-xs">Price: Low</SelectItem>
              <SelectItem value="price-high" className="text-xs">Price: High</SelectItem>
              <SelectItem value="rating" className="text-xs">Rating</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products?.map((product) => (
            <Card 
              key={product.id}
              className="cursor-pointer hover:shadow-md transition-shadow border-border/50"
              onClick={() => handleProductClick(product.id)}
            >
              <CardContent className="p-3 space-y-3">
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                  <Gift className="h-12 w-12 text-muted-foreground" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
                  
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-warning text-warning" />
                    <span className="text-xs text-muted-foreground">{product.rating}</span>
                  </div>
                  
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold text-primary">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-1">
                    {product.isReady && (
                      <Badge variant="secondary" className="text-xs">Ready</Badge>
                    )}
                    {product.isCustomizable && (
                      <Badge variant="outline" className="text-xs">Custom</Badge>
                    )}
                  </div>
                  
                  <Button size="sm" className="w-full h-8 text-xs">
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center pt-6">
          <Button variant="outline" className="w-full">
            Load More Products
          </Button>
        </div>
      </div>
    </div>
  );
}