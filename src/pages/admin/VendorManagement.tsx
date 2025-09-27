import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { GlobalSearch } from '@/components/ui/global-search';
import { 
  BusinessVendorCard, 
  BusinessStatsCard,
  BusinessSearch,
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar
} from '@/components/ui/unified-business-system';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  MoreVertical,
  Eye,
  Pause,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Phone,
  Mail,
  MapPin,
  Users,
  Store
 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { VendorComplianceTracker } from '@/components/admin/VendorComplianceTracker';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
const AdminVendorManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  // Updated vendor data for UnifiedVendorGrid
  const vendors = [
    {
      id: 'v001',
      title: 'TechGifts Studio',
      subtitle: 'TechGifts Electronics Pvt Ltd',
      status: 'active',
      rating: 4.6,
      amount: 185000,
      timeAgo: '2023-03-15',
      description: 'Electronics vendor with high performance',
      location: 'Mumbai, MH',
      category: 'Electronics',
      assignedKAM: 'Sarah M.',
      ordersCount: 89,
      compliance: 98,
      trend: 'up'
    },
    {
      id: 'v002',
      title: 'Creative Prints',
      subtitle: 'Creative Prints & Design',
      status: 'under_review',
      rating: 3.8,
      amount: 45000,
      timeAgo: '2023-11-20',
      description: 'Custom apparel vendor under review',
      location: 'Delhi, DL',
      category: 'Custom Apparel',
      assignedKAM: 'Raj P.',
      ordersCount: 23,
      compliance: 76,
      trend: 'down'
    },
    {
      id: 'v003',
      title: 'GiftCraft Solutions',
      subtitle: 'GiftCraft Corporate Solutions',
      status: 'active',
      rating: 4.3,
      amount: 125000,
      timeAgo: '2023-07-10',
      description: 'Corporate hampers specialist',
      location: 'Bangalore, KA',
      category: 'Corporate Hampers',
      assignedKAM: 'Sarah M.',
      ordersCount: 67,
      compliance: 94,
      trend: 'up'
    },
    {
      id: 'v004',
      title: 'Office Supplies Co',
      subtitle: 'Office Supplies Corporation',
      status: 'suspended',
      rating: 4.1,
      amount: 78000,
      timeAgo: '2023-09-05',
      description: 'Office supplies vendor',
      location: 'Pune, MH',
      category: 'Office Supplies',
      assignedKAM: 'Priya K.',
      ordersCount: 45,
      compliance: 65,
      trend: 'down'
    }
  ];

  // Updated KAM data for UnifiedStatsGrid
  const kamList = [
    { 
      id: 'kam1', 
      title: 'Sarah M.', 
      value: '47', 
      icon: Users, 
      trend: { direction: 'up' as const, value: '95% efficiency' },
      status: 'success',
      description: '47 vendors assigned'
    },
    { 
      id: 'kam2', 
      title: 'Raj P.', 
      value: '52', 
      icon: Users, 
      trend: { direction: 'down' as const, value: '78% efficiency' },
      status: 'warning',
      description: '52 vendors assigned'
    },
    { 
      id: 'kam3', 
      title: 'Priya K.', 
      value: '31', 
      icon: Users, 
      trend: { direction: 'up' as const, value: '98% efficiency' },
      status: 'success',
      description: '31 vendors assigned'
    },
    { 
      id: 'kam4', 
      title: 'Amit S.', 
      value: '44', 
      icon: Users, 
      trend: { direction: 'up' as const, value: '88% efficiency' },
      status: 'success',
      description: '44 vendors assigned'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success/20 text-success';
      case 'under_review': return 'bg-warning/20 text-warning';
      case 'suspended': return 'bg-destructive/20 text-destructive';
      case 'pending': return 'bg-primary/20 text-primary';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getComplianceColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-destructive';
  };

  const filteredVendors = vendors?.filter(vendor => {
    if (selectedFilter !== 'all' && vendor.status !== selectedFilter) return false;
    if (searchQuery && !vendor.name?.toLowerCase().includes(searchQuery?.toLowerCase())) return false;
    return true;
  });

  const activeVendors = vendors?.filter(v => v.status === 'active');
  const suspendedVendors = vendors?.filter(v => v.status === 'suspended');
  const underReviewVendors = vendors?.filter(v => v.status === 'under_review');

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Vendor Management</h1>
          <p className="text-muted-foreground">Oversee all platform vendors and assignments</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="bg-success/20 text-success">
            {activeVendors?.length} active
          </Badge>
          <Badge variant="secondary" className="bg-destructive/20 text-destructive">
            {suspendedVendors?.length} suspended
          </Badge>
        </div>
      </div>

      {/* Search and Filters */}
      <GlobalSearch
            value={searchQuery}
        onChange={setSearchQuery}
        onSearch={(query, filters, sort) => {
          setSearchQuery(query);
          // Additional search logic can be added here
        }}
        filters={[
          { key: 'status', label: 'Status', type: 'select', options: [
            { value: 'all', label: 'All' },
            { value: 'active', label: 'Active' },
            { value: 'under_review', label: 'Under Review' },
            { value: 'suspended', label: 'Suspended' }
          ]},
          { key: 'category', label: 'Category', type: 'select', options: [
            { value: 'all', label: 'All Categories' },
            { value: 'Electronics', label: 'Electronics' },
            { value: 'Custom Apparel', label: 'Custom Apparel' },
            { value: 'Corporate Hampers', label: 'Corporate Hampers' },
            { value: 'Office Supplies', label: 'Office Supplies' }
          ]}
        ]}
        sortOptions={[
          { key: 'rating', label: 'Rating', direction: 'desc' },
          { key: 'sales', label: 'Sales', direction: 'desc' },
          { key: 'name', label: 'Name', direction: 'asc' }
        ]}
        currentSort={{ key: 'rating', label: 'Rating', direction: 'desc' }}
        onSortChange={(sort) => console.log('Sort changed:', sort)}
        onFiltersChange={(filters) => console.log('Filters changed:', filters)}
        viewMode={viewMode === "cards" ? "grid" : "list"}
        onViewModeChange={(mode) => setViewMode(mode === "grid" ? "cards" : "table")}
        showFilters={true}
        showSort={true}
        showViewToggle={true}
        placeholder="Search vendors, businesses, locations..."
        context="admin"
        variant="admin"
        className="max-w-2xl"
      />

      {/* Vendor Management Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="assignments">KAM Assignments</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Vendor Grid */}
          <BusinessGrid columns={{ mobile: 1, tablet: 2, desktop: 2 }} gap="md">
            {filteredVendors?.map((vendor) => (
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
                role="admin"
                onViewDetails={(id) => console.log('View vendor:', id)}
                onCall={(id) => console.log('Call vendor:', id)}
                onMessage={(id) => console.log('Message vendor:', id)}
              />
            ))}
          </BusinessGrid>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          {/* KAM Assignment Overview */}
          <BusinessGrid columns={{ mobile: 2, tablet: 3, desktop: 4 }} gap="md">
            {kamList?.map((kam, index) => (
              <BusinessStatsCard
                key={index}
                title={kam.title}
                value={kam.value}
                icon={kam.icon}
                trend={kam.trend}
                status={kam.status}
                description={kam.description}
                role="admin"
                onClick={() => console.log('View KAM:', kam.title)}
              />
            ))}
          </BusinessGrid>

          {/* Bulk Assignment Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Bulk Assignment Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button variant="outline">
                  Rebalance Workload
                </Button>
                <Button variant="outline">
                  Auto-Assign New Vendors
                </Button>
                <Button variant="outline">
                  Export Assignment Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          {/* Compliance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredVendors?.map((vendor) => (
              <Card key={vendor.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{vendor.name}</h3>
                    <span className={`text-lg font-bold ${getComplianceColor(vendor.compliance)}`}>
                      {vendor.compliance}%
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Compliance Score</span>
                      <span className={`font-medium ${getComplianceColor(vendor.compliance)}`}>
                        {vendor.compliance}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          vendor.compliance >= 90 ? 'bg-success' : 
                          vendor.compliance >= 75 ? 'bg-warning' : 'bg-destructive'
                        }`}
                        style={{ width: `${vendor.compliance}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      {vendor.compliance >= 90 ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-warning" />
                      )}
                      <span className="text-muted-foreground">
                        {vendor.compliance >= 90 ? 'Fully Compliant' : 
                         vendor.compliance >= 75 ? 'Minor Issues' : 'Action Required'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminVendorManagement;