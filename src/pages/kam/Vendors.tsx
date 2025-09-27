import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials, safeString } from '@/utils/safe-operations';
import { 
  BusinessVendorCard, 
  BusinessSearch,
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar
} from '@/components/ui/unified-business-system';
import { BulkOperations, getKAMBulkOperations } from '@/components/ui/bulk-operations';
import { ExportSystem, getKAMExportConfig } from '@/components/ui/export-system';
import { AnalyticsIntegration, getKAMAnalytics } from '@/components/ui/analytics-integration';
import { 
  Search, 
  Filter, 
  Star,
  TrendingUp,
  TrendingDown,
  Phone,
  MessageSquare,
  Eye,
  MoreVertical
 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { VendorPerformanceAnalytics } from '@/components/kam/VendorPerformanceAnalytics';
import { ColumnDef } from '@tanstack/react-table';

const KAMVendors = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [selectedVendors, setSelectedVendors] = useState<any[]>([]);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const vendors = [
    {
      id: 'v001',
      title: 'TechGifts Studio',
      subtitle: 'TechGifts Electronics Pvt Ltd',
      avatar: '/placeholder.svg',
      rating: 4.6,
      reviewCount: 89,
      status: 'active' as const,
      metrics: [
        { label: 'Monthly Sales', value: 185000, format: 'currency', trend: 'up' },
        { label: 'Orders', value: 89, trend: 'up' }
      ],
      description: 'Mumbai, MH • Electronics • 2 days ago',
      location: 'Mumbai, MH'
    },
    {
      id: 'v002', 
      title: 'Creative Prints',
      subtitle: 'Creative Prints & Design',
      avatar: '/placeholder.svg',
      rating: 4.2,
      reviewCount: 156,
      status: 'active' as const,
      metrics: [
        { label: 'Monthly Sales', value: 125000, format: 'currency', trend: 'stable' },
        { label: 'Orders', value: 67, trend: 'up' }
      ],
      description: 'Delhi, DL • Printing • 1 day ago',
      location: 'Delhi, DL'
    },
    {
      id: 'v003',
      title: 'GiftBox Solutions',
      subtitle: 'GiftBox Solutions Pvt Ltd',
      avatar: '/placeholder.svg',
      rating: 4.8,
      reviewCount: 234,
      status: 'active' as const,
      metrics: [
        { label: 'Monthly Sales', value: 245000, format: 'currency', trend: 'up' },
        { label: 'Orders', value: 123, trend: 'up' }
      ],
      description: 'Bangalore, KA • Gifts • 3 days ago',
      location: 'Bangalore, KA'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'high-performer': return 'bg-success/20 text-success';
      case 'at-risk': return 'bg-destructive/20 text-destructive';
      case 'stable': return 'bg-primary/20 text-primary';
      case 'new': return 'bg-secondary/20 text-secondary';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const statusCounts = {
    all: vendors?.length,
    'high-performer': vendors?.filter(v => v.rating >= 4.5).length,
    'at-risk': vendors?.filter(v => v.rating < 4.0).length,
    'stable': vendors?.filter(v => v.rating >= 4.0 && v.rating < 4.5).length,
    'new': 2
  };

  const columns: ColumnDef<any>[] = [
    {
      accessorKey: 'name',
      header: 'Vendor',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={row.original.avatar} alt={row.original.name} />
            <AvatarFallback>{getInitials(row.original.name)}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{row.original.name}</div>
            <div className="text-sm text-muted-foreground">{row.original.businessName}</div>
          </div>
        </div>
      ),
    },
    {
      accessorKey: 'rating',
      header: 'Rating',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-accent text-accent" />
          <span className="font-medium">{row.original.rating}</span>
        </div>
      ),
    },
    {
      accessorKey: 'monthlySales',
      header: 'Monthly Sales',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <span className="font-medium">₹{(row.original.monthlySales / 1000).toFixed(0)}K</span>
          {row.original.trend === 'up' ? (
            <TrendingUp className="h-4 w-4 text-success" />
          ) : (
            <TrendingDown className="h-4 w-4 text-destructive" />
          )}
        </div>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge className={getStatusColor(row.original.status)}>
          {row.original.status?.replace('-', ' ')}
        </Badge>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => {
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Phone className="h-4 w-4 mr-2" />
                Call Vendor
              </DropdownMenuItem>
              <DropdownMenuItem>
                <MessageSquare className="h-4 w-4 mr-2" />
                Send Message
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const filteredVendors = vendors?.filter(vendor => {
    if (selectedFilter !== 'all' && vendor.status !== selectedFilter) return false;
    if (searchQuery && !vendor.title?.toLowerCase().includes(searchQuery?.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Vendors</h1>
          <p className="text-muted-foreground">47 vendors assigned to you</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("table")}
          >
            Table View
          </Button>
          <Button
            variant={viewMode === "cards" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("cards")}
          >
            Card View
          </Button>
          <Button
            variant={showAnalytics ? "default" : "outline"}
            size="sm"
            onClick={() => setShowAnalytics(!showAnalytics)}
          >
            Analytics
          </Button>
        </div>
      </div>

      {/* Enhanced GlobalSearch for KAM */}
      <UnifiedBusinessSearch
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
            { value: 'inactive', label: 'Inactive' },
            { value: 'pending', label: 'Pending' }
          ]},
          { key: 'rating', label: 'Rating Range', type: 'range' }
        ]}
        sortOptions={[
          { key: 'rating', label: 'Rating', direction: 'desc' },
          { key: 'sales', label: 'Sales', direction: 'desc' },
          { key: 'name', label: 'Name', direction: 'asc' }
        ]}
        currentSort={{ key: 'rating', label: 'Rating', direction: 'desc' }}
        onSortChange={(sort) => {
            // TODO: Implement sort functionality
          }}
        onFiltersChange={(filters) => {
            // TODO: Implement filter functionality
          }}
        viewMode={viewMode === "cards" ? "grid" : "list"}
        onViewModeChange={(mode) => setViewMode(mode === "grid" ? "cards" : "table")}
        showFilters={true}
        showSort={true}
        showViewToggle={true}
        placeholder="Search vendors, businesses, locations..."
        role="kam"
        className="max-w-2xl"
      />

      {/* Analytics Dashboard */}
      {showAnalytics && (
        <AnalyticsIntegration
          metrics={getKAMAnalytics().metrics}
          charts={getKAMAnalytics().charts}
          context="kam"
          onRefresh={() => {
            // TODO: Implement analytics refresh
          }}
          onExportAnalytics={() => {
            // TODO: Implement analytics export
          }}
        />
      )}

      {/* Bulk Operations */}
      {selectedVendors?.length > 0 && (
        <BulkOperations
          selectedItems={selectedVendors}
          totalItems={filteredVendors?.length}
          onSelectAll={() => setSelectedVendors(filteredVendors)}
          onClearSelection={() => setSelectedVendors([])}
          onBulkAction={(action, items) => {
            // TODO: Implement bulk actions
          }}
          operations={getKAMBulkOperations()}
          context="kam"
        />
      )}

      {/* Export System */}
      <ExportSystem
        data={filteredVendors}
        context="kam"
        onExport={async (format, options) => {
          // TODO: Implement export functionality
        }}
      />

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
            role="kam"
            onViewDetails={(id) => {
            // TODO: Implement vendor view
          }}
            onCall={(id) => {
            // TODO: Implement vendor call
          }}
            onMessage={(id) => {
            // TODO: Implement vendor messaging
          }}
          />
        ))}
      </BusinessGrid>

      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-success">12</div>
              <p className="text-sm text-muted-foreground">High Performers</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">28</div>
              <p className="text-sm text-muted-foreground">Stable</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-destructive">5</div>
              <p className="text-sm text-muted-foreground">At Risk</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">2</div>
              <p className="text-sm text-muted-foreground">New This Month</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KAMVendors;