import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GlobalSearch } from "@/components/ui/global-search";
import { 
  BusinessVendorCard,
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar
} from "@/components/ui/unified-business-system";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Filter, Search, MapPin, Star, Clock } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Vendors Listing Page - Missing page implementation
export default function Vendors() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Updated vendor data for UnifiedVendorGrid
  const mockVendors = [
    {
      id: "qg001",
      title: "QuickGifts",
      subtitle: "Custom Photo Mugs & Frames",
      status: "active",
      rating: 4.3,
      amount: 500,
      timeAgo: "35 min",
      description: "Free delivery ₹500+ • Same day",
      location: "2.5 km",
      category: "Mugs, Frames, Stationery",
      ordersCount: 1247,
      deliveryTime: "35 min",
      deliveryFee: 0,
      minOrder: 500,
      isOpen: true
    },
    {
      id: "cg002",
      title: "Creative Gifts",
      subtitle: "Gift Hampers & Custom Items",
      status: "active",
      rating: 4.1,
      amount: 300,
      timeAgo: "45 min",
      description: "Premium Quality",
      location: "3.2 km",
      category: "Gift Hampers, Custom Items",
      ordersCount: 892,
      deliveryTime: "45 min",
      deliveryFee: 50,
      minOrder: 300,
      isOpen: true
    },
    {
      id: "sg003",
      title: "Swift Gifts",
      subtitle: "Electronics & Accessories",
      status: "active",
      rating: 4.5,
      amount: 400,
      timeAgo: "25 min",
      description: "Fast delivery • Top rated",
      location: "1.8 km",
      category: "Electronics, Accessories",
      ordersCount: 2156,
      deliveryTime: "25 min",
      deliveryFee: 0,
      minOrder: 400,
      isOpen: true
    }
  ];

  const categories = [
    { id: "all", label: "All Vendors" },
    { id: "mugs", label: "Mugs & Drinkware" },
    { id: "apparel", label: "Apparel & Clothing" },
    { id: "hampers", label: "Gift Hampers" },
    { id: "electronics", label: "Electronics" }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Vendors Near You</h1>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>

      <GlobalSearch
        value={searchQuery}
        onChange={setSearchQuery}
        onSearch={(query, filters, sort) => {
          setSearchQuery(query);
          // Additional search logic can be added here
        }}
        filters={[
          { key: 'category', label: 'Category', type: 'select', options: [
            { value: 'all', label: 'All Categories' },
            { value: 'mugs', label: 'Mugs & Drinkware' },
            { value: 'apparel', label: 'Apparel & Clothing' },
            { value: 'hampers', label: 'Gift Hampers' },
            { value: 'electronics', label: 'Electronics' }
          ]},
          { key: 'delivery', label: 'Delivery Time', type: 'select', options: [
            { value: 'all', label: 'Any Time' },
            { value: 'fast', label: 'Under 30 min' },
            { value: 'standard', label: '30-60 min' }
          ]}
        ]}
        sortOptions={[
          { key: 'rating', label: 'Rating', direction: 'desc' },
          { key: 'distance', label: 'Distance', direction: 'asc' },
          { key: 'delivery', label: 'Delivery Time', direction: 'asc' }
        ]}
        currentSort={{ key: 'rating', label: 'Rating', direction: 'desc' }}
        onSortChange={(sort) => console.log('Sort changed:', sort)}
        onFiltersChange={(filters) => console.log('Filters changed:', filters)}
        viewMode="grid"
        onViewModeChange={(mode) => console.log('View mode changed:', mode)}
        showFilters={true}
        showSort={true}
        showViewToggle={false}
        placeholder="Search vendors, categories, locations..."
        context="customer"
        variant="default"
        className="max-w-2xl"
      />

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full">
          {categories?.map((category) => (
            <TabsTrigger key={category.id} value={category.id} className="text-xs">
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="space-y-4">
          <BusinessGrid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
            {mockVendors?.map((vendor) => (
              <BusinessVendorCard
                key={vendor.id}
                id={vendor.id}
                name={vendor.name}
                business={vendor.business}
                location={vendor.location}
                rating={vendor.rating}
                status={vendor.status}
                sales={vendor.sales}
                orders={vendor.orders}
                avatar={vendor.avatar}
                role="customer"
                onViewDetails={(id) => navigate(`/vendor/${id}`)}
                onCall={(id) => console.log('Call vendor:', id)}
                onMessage={(id) => console.log('Message vendor:', id)}
              />
            ))}
          </BusinessGrid>
        </TabsContent>
      </Tabs>
    </div>
  );
}