import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  BusinessOrderCard, 
  BusinessSearch,
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar,
  BusinessDataTable
} from "@/components/ui/unified-business-system";
import { BulkOperations, getSellerBulkOperations } from "@/components/ui/bulk-operations";
import { ExportSystem, getSellerExportConfig } from "@/components/ui/export-system";
import { AnalyticsIntegration, getSellerAnalytics } from "@/components/ui/analytics-integration";
import { LazyWrapper, LazyIntersection, PerformanceMonitor } from "@/components/ui/lazy-loading";
// import { VirtualizedDataTable } from "@/components/ui/data-virtualization";
import { useCache, CacheStatus, useDebouncedSearch } from "@/components/ui/caching-system";
import { PreviewUploader } from "@/components/seller/PreviewUploader";
import { Search, Filter, Upload, CheckCircle, Package, Camera, FileText, User, Eye, MoreHorizontal } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { ColumnDef } from "@tanstack/react-table";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mobile-First Order Management for B2C Gifting Marketplace
// Following Wyshkit Knowledge Base: Filter bar, Order cards, Preview upload interface
const Orders = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [previewNotes, setPreviewNotes] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [selectedOrders, setSelectedOrders] = useState<any[]>([]);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showCacheStatus, setShowCacheStatus] = useState(false);
  const [useVirtualization, setUseVirtualization] = useState(false);

  // Knowledge Base: Filter bar (All, New, Preview Needed, In Progress, Completed)
  const orders = [
    {
      id: "WY001234",
      title: "Corporate T-Shirts (50 pieces)",
      subtitle: "TechCorp Solutions",
      amount: 13750,
      status: "pending" as const,
      time: "2h ago",
      metrics: [{ label: "Amount", value: 13750, format: "currency" }],
      description: "2h ago • Preview needed",
      customization: {
        front: "Company logo (4 inches, center)",
        back: "Team building message (full back)",
        files: ["company-logo.png", "team-message.pdf"]
      },
      customerNote: "Logo should be 4 inches on front center. Message on full back.",
      sizes: "S(10) M(20) L(15) XL(5)"
    },
    {
      id: "WY001235", 
      title: "Birthday Mug",
      subtitle: "Ravi Sharma",
      amount: 299,
      status: "pending" as const,
      time: "30m ago",
      metrics: [{ label: "Amount", value: 299, format: "currency" }],
      description: "30m ago • New order",
      customization: {
        text: "Happy Birthday Priya!",
        photo: "birthday-photo.jpg"
      }
    },
    {
      id: "WY001236",
      title: "Diwali Hamper",
      subtitle: "StartupXYZ", 
      amount: 2499,
      status: "approved" as const,
      time: "1d ago",
      metrics: [{ label: "Amount", value: 2499, format: "currency" }],
      description: "1d ago • Completed"
    },
    {
      id: "WY001237",
      product: "Custom Notebooks (25)",
      customer: "Design Studio",
      amount: 3750,
      status: "in-progress",
      time: "4h ago",
      customization: {
        cover: "Company branding",
        pages: "Custom layout design"
      }
    }
  ];

  const statusCounts = {
    all: orders?.length,
    new: orders?.filter(o => o.status === "new").length,
    "preview-needed": orders?.filter(o => o.status === "preview-needed").length,
    "in-progress": orders?.filter(o => o.status === "in-progress").length,
    completed: orders?.filter(o => o.status === "completed").length
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      "new": { variant: "info" as const, label: "New" },
      "preview-needed": { variant: "warning" as const, label: "Preview Needed" },
      "in-progress": { variant: "secondary" as const, label: "In Progress" },
      "completed": { variant: "success" as const, label: "Completed" }
    };
    const config = variants[status as keyof typeof variants] || { variant: "secondary" as const, label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  // DataTable columns definition
  const columns: ColumnDef<typeof orders[0]>[] = [
    {
      accessorKey: "id",
      header: "Order ID",
      cell: ({ row }) => (
        <div className="font-medium text-primary">
          {row.getValue("id")}
        </div>
      ),
    },
    {
      accessorKey: "product",
      header: "Product",
      cell: ({ row }) => (
        <div className="w-full max-w-[200px] sm:max-w-[200px] truncate">
          {row.getValue("product")}
        </div>
      ),
    },
    {
      accessorKey: "customer",
      header: "Customer",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground" />
          {row.getValue("customer")}
        </div>
      ),
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }) => (
        <div className="font-medium">
          ₹{row.getValue<number>("amount").toLocaleString()}
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        const statusConfig = getStatusBadge(status);
        return statusConfig;
      },
    },
    {
      accessorKey: "time",
      header: "Time",
      cell: ({ row }) => (
        <div className="text-sm text-muted-foreground">
          {row.getValue("time")}
        </div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const order = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </DropdownMenuItem>
              {order.status === "preview-needed" && (
                <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Preview
                </DropdownMenuItem>
              )}
              <DropdownMenuItem>
                <FileText className="h-4 w-4 mr-2" />
                Generate Invoice
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const getActionButton = (order: any) => {
    switch (order.status) {
      case "preview-needed":
        return <Button size="sm" onClick={() => setSelectedOrder(order)}>Create Preview</Button>;
      case "new": 
        return <Button size="sm" variant="outline" onClick={() => setSelectedOrder(order)}>Accept Order</Button>;
      default:
        return <Button size="sm" variant="outline" onClick={() => setSelectedOrder(order)}>View Details</Button>;
    }
  };

  const handleUploadPreview = () => {
    toast({
      title: "Preview uploaded successfully!",
      description: "Customer will be notified via platform system",
    });
    setSelectedOrder(null);
    setPreviewNotes("");
  };

  // Cached orders data
  const { data: cachedOrders, refetch: refetchOrders } = useCache(
    `seller-orders-${selectedFilter}`,
    async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 100));
      return orders?.filter(order => {
    const matchesFilter = selectedFilter === "all" || order.status === selectedFilter;
        return matchesFilter;
      });
    },
    { ttl: 2 * 60 * 1000 } // 2 minutes cache
  );

  // Debounced search
  const { query: debouncedQuery, setQuery: setDebouncedQuery } = useDebouncedSearch(
    async (searchQuery: string) => {
      if (!cachedOrders) return [];
      return cachedOrders?.filter(order => 
        order.id?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
        order.product?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
        order.customer?.toLowerCase().includes(searchQuery?.toLowerCase())
      );
    }
  );

  const filteredOrders = useMemo(() => {
    if (!cachedOrders) return [];
    if (!searchQuery?.trim()) return cachedOrders;
    
    return cachedOrders?.filter(order => 
      order.id?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
      order.product?.toLowerCase().includes(searchQuery?.toLowerCase()) ||
      order.customer?.toLowerCase().includes(searchQuery?.toLowerCase())
    );
  }, [cachedOrders, searchQuery]);

  return (
    <div className="p-4 pb-20 space-y-4 max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Your Orders</h1>
          <p className="text-muted-foreground">Manage customer orders and previews</p>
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
          <Button
            variant={showCacheStatus ? "default" : "outline"}
            size="sm"
            onClick={() => setShowCacheStatus(!showCacheStatus)}
          >
            Cache
          </Button>
          <Button
            variant={useVirtualization ? "default" : "outline"}
            size="sm"
            onClick={() => setUseVirtualization(!useVirtualization)}
          >
            Virtual
          </Button>
        </div>
      </div>

      {/* Status Filter Chips - Knowledge Base: Filter bar */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {Object.entries(statusCounts).map(([status, count]) => (
          <Button
            key={status}
            variant={selectedFilter === status ? "default" : "outline"}
            onClick={() => setSelectedFilter(status)}
            className="flex flex-col h-auto py-3"
            size="sm"
          >
            <span className="text-lg font-semibold">{count}</span>
            <span className="text-xs capitalize">{status?.replace("-", " ")}</span>
          </Button>
        ))}
      </div>

      {/* Enhanced GlobalSearch for Seller */}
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
            { value: 'pending', label: 'Pending' },
            { value: 'approved', label: 'Approved' },
            { value: 'rejected', label: 'Rejected' }
          ]},
          { key: 'amount', label: 'Amount Range', type: 'range' }
        ]}
        sortOptions={[
          { key: 'time', label: 'Time', direction: 'desc' },
          { key: 'amount', label: 'Amount', direction: 'desc' },
          { key: 'customer', label: 'Customer', direction: 'asc' }
        ]}
        currentSort={{ key: 'time', label: 'Time', direction: 'desc' }}
        onSortChange={(sort) => console.log('Sort changed:', sort)}
        onFiltersChange={(filters) => console.log('Filters changed:', filters)}
        viewMode={viewMode === "cards" ? "grid" : "list"}
        onViewModeChange={(mode) => setViewMode(mode === "grid" ? "cards" : "table")}
        showFilters={true}
        showSort={true}
        showViewToggle={true}
        placeholder="Search orders, customers, products..."
        role="seller"
        className="max-w-2xl"
      />

      {/* Cache Status */}
      {showCacheStatus && (
        <LazyWrapper>
          <CacheStatus />
        </LazyWrapper>
      )}

      {/* Analytics Dashboard */}
      {showAnalytics && (
        <LazyWrapper>
          <AnalyticsIntegration
            metrics={getSellerAnalytics().metrics}
            charts={getSellerAnalytics().charts}
            context="seller"
            onRefresh={() => console.log("Refreshing analytics...")}
            onExportAnalytics={() => console.log("Exporting analytics...")}
          />
        </LazyWrapper>
      )}

      {/* Bulk Operations */}
      {selectedOrders?.length > 0 && (
        <BulkOperations
          selectedItems={selectedOrders}
          totalItems={filteredOrders?.length}
          onSelectAll={() => setSelectedOrders(filteredOrders)}
          onClearSelection={() => setSelectedOrders([])}
          onBulkAction={(action, items) => {
            console.log(`Bulk action: ${action}`, items);
            toast({
              title: "Bulk Action Completed",
              description: `${action} performed on ${items?.length} orders`,
            });
          }}
          operations={getSellerBulkOperations()}
          context="seller"
        />
      )}

      {/* Export System */}
      <ExportSystem
        data={filteredOrders}
        context="seller"
        onExport={async (format, options) => {
          console.log(`Exporting ${format}`, options);
          toast({
            title: "Export Started",
            description: `Exporting ${filteredOrders?.length} orders as ${format?.toUpperCase()}`,
          });
        }}
      />

      {/* Orders Content - Table or Card View */}
      <PerformanceMonitor componentName="SellerOrders">
        {viewMode === "table" ? (
          false ? (
            <div>Virtualization temporarily disabled</div>
          ) : (
            <SellerDataTable
              columns={columns}
              data={filteredOrders}
              searchKey="id"
              searchPlaceholder="Search by order ID, product, or customer..."
              features={["bulk-actions", "export"]}
              onRowSelectionChange={(selectedRows) => {
                setSelectedOrders(selectedRows);
              }}
            />
          )
        ) : (
          <LazyIntersection>
            <BusinessGrid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
              {filteredOrders?.map((order) => (
                <BusinessOrderCard
                  key={order.id}
                  id={order.id}
                  title={order.title}
                  subtitle={order.subtitle}
                  status={order.status}
                  amount={order.amount}
                  timeAgo={order.timeAgo}
                  priority={order.priority}
                  description={order.description}
                  role="seller"
                  onViewDetails={(id) => setSelectedOrder(order)}
                  onAction={(id, action) => console.log(`${action} order:`, id)}
                />
              ))}
            </BusinessGrid>
          </LazyIntersection>
        )}
      </PerformanceMonitor>

      {/* Order Detail/Preview Modal - Knowledge Base: Order detail modal, Preview upload interface */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order #{selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Order Details</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="font-medium">Product:</span> {selectedOrder.title}</p>
                    <p><span className="font-medium">Customer:</span> {selectedOrder.subtitle}</p>
                    <p><span className="font-medium">Amount:</span> ₹{(selectedOrder.amount || 0).toLocaleString()}</p>
                    <p><span className="font-medium">Status:</span> {selectedOrder.status}</p>
                    {selectedOrder.sizes && <p><span className="font-medium">Sizes:</span> {selectedOrder.sizes}</p>}
                  </div>
                </div>
                
                {selectedOrder.customization && (
                  <div>
                    <h4 className="font-medium mb-2">Customization Required</h4>
                    <div className="space-y-1 text-sm">
                      {Object.entries(selectedOrder.customization).map(([key, value]) => (
                        <p key={key}>
                          <span className="font-medium capitalize">{key}:</span> {Array.isArray(value) ? value.join(", ") : String(value)}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {selectedOrder.customerNote && (
                <div>
                  <h4 className="font-medium mb-2">Special Instructions</h4>
                  <p className="text-sm bg-muted p-3 rounded-lg border">{selectedOrder.customerNote}</p>
                </div>
              )}

              {selectedOrder.status === "preview-needed" && (
                <PreviewUploader
                  orderId={selectedOrder.id}
                  onUpload={(files, message) => {
                    console.log("Preview uploaded:", files, message);
                    toast({
                      title: "Preview uploaded successfully!",
                      description: "Customer will be notified via platform system",
                    });
                    setSelectedOrder(null);
                  }}
                  onCancel={() => setSelectedOrder(null)}
                />
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Orders;