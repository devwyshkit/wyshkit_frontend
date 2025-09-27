import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FilterChip, InputChip } from "@/components/ui/chip";
import { AdvancedFilters, createProductFilters } from "@/components/ui/advanced-filters";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  ArrowLeft, 
  Search as SearchIcon, 
  Filter, 
  SlidersHorizontal,
  Star,
  Clock,
  Gift,
  X
} from "lucide-react";

// WYSHKIT Search Results Page - Advanced product discovery
// Following Google Shopping results pattern from specification
export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [advancedFilters, setAdvancedFilters] = useState<Record<string, any>>({});
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Mock search results following specification
  const searchResults = [
    {
      id: "sr001",
      name: "Birthday Photo Frame",
      price: 599,
      vendor: "QuickGifts",
      image: "/placeholder.svg",
      rating: 4.8,
      reviewCount: 156,
      deliveryTime: "Same day",
      badge: "Free preview",
      isSponsored: true,
      isCustomizable: true
    },
    {
      id: "sr002", 
      name: "Coffee Mug Set",
      price: 299,
      vendor: "SweetGifts",
      image: "/placeholder.svg", 
      rating: 4.8,
      reviewCount: 156,
      deliveryTime: "Ready stock",
      badge: null,
      isSponsored: false,
      isCustomizable: false
    },
    {
      id: "sr003",
      name: "Custom Birthday Cake", 
      price: 899,
      vendor: "CakeStudio",
      image: "/placeholder.svg",
      rating: 4.6,
      reviewCount: 89,
      deliveryTime: "2hr delivery", 
      badge: "Fresh today",
      isSponsored: false,
      isCustomizable: true
    }
  ];

  const filterOptions = [
    { label: "Under ₹500", value: "price-500", count: 45 },
    { label: "Same Day", value: "same-day", count: 23 },
    { label: "4★+", value: "rating-4", count: 67 },
    { label: "Custom", value: "customizable", count: 34 },
    { label: "Ready Stock", value: "ready", count: 56 }
  ];

  const sortOptions = [
    { label: "Relevance", value: "relevance" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Rating", value: "rating" },
    { label: "Delivery Time", value: "delivery" }
  ];

  useEffect(() => {
    // Parse URL parameters
    const occasion = searchParams.get('occasion');
    const category = searchParams.get('category');
    const query = searchParams.get('q');
    
    if (occasion) {
      setActiveFilters(prev => [...prev, `occasion-${occasion}`]);
    }
    if (category) {
      setActiveFilters(prev => [...prev, `category-${category}`]);
    }
  }, [searchParams]);

  const handleSearch = () => {
    if (searchQuery?.trim()) {
      setSearchParams({ q: searchQuery });
    }
  };

  const handleFilterToggle = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev?.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const handleRemoveFilter = (filter: string) => {
    setActiveFilters(prev => prev?.filter(f => f !== filter));
  };

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const handleAdvancedFilterChange = (filterId: string, value: any) => {
    setAdvancedFilters(prev => ({
      ...prev,
      [filterId]: value
    }));
  };

  const handleClearAdvancedFilters = () => {
    setAdvancedFilters({});
  };

  const handleApplyAdvancedFilters = () => {
    // Apply filters logic here
    setShowAdvancedFilters(false);
  };

  const resultCount = searchResults?.length * 127; // Mock total count

  return (
    <div className="min-h-screen bg-background">
      {/* Search Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate('/')}
            className="h-10 w-10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search gifts, vendors, occasions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-10 pr-4 h-10 bg-muted/50 border-0 rounded-xl"
            />
          </div>
        </div>

        {/* Results Summary & Sort */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {resultCount.toLocaleString()} results {searchQuery && `for "${searchQuery}"`}
          </p>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions?.map((option) => (
                <SelectItem key={option.value} value={option.value} className="text-xs">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="border-b border-border/50 p-4 space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <Dialog open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="flex-shrink-0">
                <Filter className="h-4 w-4 mr-1" />
                Filters
                {Object.keys(advancedFilters).length > 0 && (
                  <Badge variant="primary" className="ml-1 text-xs">
                    {Object.keys(advancedFilters).length}
                  </Badge>
                )}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[80vh] overflow-hidden">
              <DialogHeader>
                <DialogTitle>Advanced Filters</DialogTitle>
              </DialogHeader>
              <AdvancedFilters
                filters={createProductFilters()}
                activeFilters={advancedFilters}
                onFilterChange={handleAdvancedFilterChange}
                onClearAll={handleClearAdvancedFilters}
                onApply={handleApplyAdvancedFilters}
                variant="modal"
              />
            </DialogContent>
          </Dialog>
          {filterOptions?.map((filter) => (
            <FilterChip
              key={filter.value}
              selected={activeFilters.includes(filter.value)}
              onClick={() => handleFilterToggle(filter.value)}
              className="flex-shrink-0"
            >
              {filter.label}
              <Badge variant="secondary" className="ml-1 text-xs">
                {filter.count}
              </Badge>
            </FilterChip>
          ))}
        </div>

        {/* Active Filters */}
        {activeFilters?.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground">Active:</span>
            {activeFilters?.map((filter) => (
              <InputChip
                key={filter}
                className="text-xs"
                onDismiss={() => handleRemoveFilter(filter)}
              >
                {filter?.split('-')?.[1] || filter} 
              </InputChip>
            ))}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setActiveFilters([])}
              className="text-xs h-6"
            >
              Clear All
            </Button>
          </div>
        )}
      </div>

      {/* Search Results */}
      <div className="p-4 space-y-4">
        {searchResults?.map((result) => (
          <Card 
            key={result.id}
            className={`cursor-pointer hover:shadow-md transition-shadow border-border/50 ${
              result.isSponsored ? 'border-primary/20 bg-primary/5' : ''
            }`}
            onClick={() => handleProductClick(result.id)}
          >
            <CardContent className="p-4">
              {result.isSponsored && (
                <Badge variant="outline" className="mb-3 text-xs text-primary border-primary/30">
                  SPONSORED
                </Badge>
              )}
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                  <Gift className="h-8 w-8 text-muted-foreground" />
                </div>
                
                <div className="flex-1 space-y-2">
                  <div>
                    <h3 className="font-semibold text-base line-clamp-1">{result.name}</h3>
                    <p className="text-sm text-muted-foreground">{result.vendor}</p>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-warning text-warning" />
                      <span>{result.rating}</span>
                      <span>({result.reviewCount})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{result.deliveryTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-primary text-lg">₹{result.price}</span>
                      {result.badge && (
                        <Badge variant="secondary" className="text-xs">
                          {result.badge}
                        </Badge>
                      )}
                    </div>
                    
                    {result.isCustomizable && (
                      <Badge variant="outline" className="text-xs">
                        Customizable
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Load More */}
        <div className="text-center pt-6">
          <Button variant="outline" className="w-full">
            Load More Results
          </Button>
        </div>
      </div>
    </div>
  );
}