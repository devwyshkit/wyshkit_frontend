import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Timeline } from "@/components/ui/timeline";
import { useOrderRealtimeUpdates } from "@/hooks/use-realtime-updates";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  ArrowLeft, 
  Package, 
  Clock, 
  CheckCircle, 
  Truck, 
  MapPin,
  Phone,
  MessageSquare,
  Eye,
  RotateCcw,
  Star,
  AlertCircle,
  Wifi,
  WifiOff
} from "lucide-react";

// WYSHKIT Order Tracking Page - Real-time order status monitoring
// Following Domino's pizza tracker pattern from specification  
export default function Orders() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("all");
  const [orders, setOrders] = useState<any[]>([]);

  // Real-time updates for active orders
  const activeOrderIds = orders
    .filter(order => !["delivered", "cancelled"].includes(order.status))
    .map(order => order.id);

  const { isConnected, connectionStatus } = useOrderRealtimeUpdates(
    activeOrderIds[0] || '', // Subscribe to first active order for demo
    {
      enabled: activeOrderIds?.length > 0,
      onStatusUpdate: (status) => {
        // Update order status in real-time
        setOrders(prev => prev?.map(order => 
          order.id === activeOrderIds[0] 
            ? { ...order, status }
            : order
        ));
      },
      onDeliveryUpdate: (update) => {
        // Update delivery information
        setOrders(prev => prev?.map(order => 
          order.id === activeOrderIds[0] 
            ? { ...order, deliveryPartner: update.deliveryPartner, progress: update.progress }
            : order
        ));
      },
      onPreviewReady: () => {
        // Handle preview ready notification
        setOrders(prev => prev?.map(order => 
          order.id === activeOrderIds[0] 
            ? { ...order, status: 'preview_ready' }
            : order
        ));
      }
    }
  );

  // Initialize orders data
  useEffect(() => {
    // Mock orders data following specification
    const mockOrders = [
    {
      id: "WY001234",
      type: "regular",
      date: "Dec 10, 2024",
      total: 385,
      status: "out_for_delivery",
      vendor: "QuickGifts",
      items: ["Coffee Mug + Gift wrap"],
      estimatedDelivery: "4:30 PM today",
      deliveryPartner: {
        name: "Rajesh M.",
        phone: "+91-9876543210"
      },
      progress: 75,
      timeline: [
        { time: "2:45 PM", title: "Order confirmed", completed: true },
        { time: "2:50 PM", title: "Vendor started preparation", completed: true },
        { time: "3:15 PM", title: "Order ready for pickup", completed: true },
        { time: "3:30 PM", title: "Out for delivery", completed: true },
        { time: "4:30 PM", title: "Estimated delivery", completed: false }
      ]
    },
    {
      id: "WY001235",
      type: "custom", 
      date: "Dec 8, 2024",
      total: 12699,
      status: "preview_ready",
      vendor: "OfficeGifts",
      items: ["T-Shirts × 50 with custom logo"],
      previewNote: "Logo positioned as requested. Production starts immediately after approval.",
      timeline: [
        { time: "Dec 8, 2:30 PM", title: "Order placed", completed: true },
        { time: "Dec 8, 3:15 PM", title: "Design uploaded", completed: true },
        { time: "Dec 9, 10:00 AM", title: "Preview created", completed: true },
        { time: "Pending", title: "Awaiting approval", completed: false },
        { time: "TBD", title: "Production start", completed: false },
        { time: "TBD", title: "Delivery", completed: false }
      ]
    },
    {
      id: "WY001233",
      type: "regular",
      date: "Dec 5, 2024", 
      total: 1299,
      status: "delivered",
      vendor: "GiftStudio",
      items: ["Birthday Hamper"],
      deliveryDate: "Dec 6, 2024",
      timeline: [
        { time: "Dec 5, 3:00 PM", title: "Order confirmed", completed: true },
        { time: "Dec 6, 9:00 AM", title: "Out for delivery", completed: true },
        { time: "Dec 6, 2:15 PM", title: "Delivered", completed: true }
      ]
    }
    ];
    
    setOrders(mockOrders);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "success";
      case "out_for_delivery": return "primary";
      case "preview_ready": return "warning";
      case "processing": return "secondary";
      case "cancelled": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "delivered": return "Delivered";
      case "out_for_delivery": return "Out for Delivery";
      case "preview_ready": return "Preview Ready";
      case "processing": return "Processing";
      case "cancelled": return "Cancelled";
      default: return "Unknown";
    }
  };

  const filteredOrders = orders?.filter(order => {
    switch (selectedTab) {
      case "delivered": return order.status === "delivered";
      case "custom": return order.type === "custom";
      case "active": return !["delivered", "cancelled"].includes(order.status);
      default: return true;
    }
  });

  const handleOrderClick = (orderId: string) => {
    navigate(`/orders/${orderId}`);
  };

  const handleTrackLive = (orderId: string) => {
    // Open live tracking
    // Open live tracking functionality
  };

  const handleApprovePreview = (orderId: string) => {
    // Handle preview approval functionality
    console.log("Approving preview for order:", orderId);
    // In a real app, this would make an API call to approve the preview
    // For now, we'll just show a success message
    alert("Preview approved! Production will start immediately.");
  };

  const handleViewPreview = (orderId: string) => {
    // Handle preview viewing functionality
    console.log("Viewing preview for order:", orderId);
    // In a real app, this would open a modal or navigate to preview page
    alert("Opening preview images...");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate(-1)}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Your Orders</h1>
              <p className="text-sm text-muted-foreground">{orders?.length} total orders</p>
            </div>
          </div>
          
          {/* Real-time connection status */}
          <div className="flex items-center gap-2">
            {isConnected ? (
              <div className="flex items-center gap-1 text-success">
                <Wifi className="h-4 w-4" />
                <span className="text-xs">Live</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-muted-foreground">
                <WifiOff className="h-4 w-4" />
                <span className="text-xs">Offline</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Tabs */}
      <div className="p-4">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
            <TabsTrigger value="active" className="flex-1">Active</TabsTrigger>
            <TabsTrigger value="delivered" className="flex-1">Delivered</TabsTrigger>
            <TabsTrigger value="custom" className="flex-1">Custom</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab} className="mt-6 space-y-4">
            {filteredOrders?.map((order) => (
              <Card 
                key={order.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleOrderClick(order.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">Order #{order.id}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {order.date} • {order.vendor} • ₹{order.total}
                      </p>
                    </div>
                    <Badge variant={getStatusColor(order.status) as any} className="text-xs">
                      {getStatusLabel(order.status)}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium">{order.items.join(", ")}</p>
                  </div>

                  {/* Order Status Specific Content */}
                  {order.status === "out_for_delivery" && (
                    <div className="space-y-3">
                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Out for Delivery</span>
                          <span>Arrives by {order.estimatedDelivery}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${order.progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Delivery Partner */}
                      <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <Truck className="h-4 w-4 text-primary-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{order.deliveryPartner?.name}</p>
                            <p className="text-xs text-muted-foreground">Your delivery partner</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={(e) => {
                            e.stopPropagation();
                            handleTrackLive(order.id);
                          }}>
                            <MapPin className="h-3 w-3 mr-1" />
                            Track Live
                          </Button>
                          <Button size="sm" variant="outline">
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {order.status === "preview_ready" && (
                    <div className="space-y-3">
                      <div className="p-3 border border-warning/50 rounded-lg bg-warning/5">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-warning flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-warning">Preview Ready for Approval</h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              {order.previewNote}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApprovePreview(order.id);
                          }}
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Approve Preview
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewPreview(order.id);
                          }}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Preview
                        </Button>
                      </div>
                    </div>
                  )}

                  {order.status === "delivered" && (
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1 text-sm text-success">
                        <CheckCircle className="h-4 w-4" />
                        <span>Delivered on {order.deliveryDate}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <RotateCcw className="h-3 w-3 mr-1" />
                          Reorder
                        </Button>
                        <Button size="sm" variant="outline">
                          <Star className="h-3 w-3 mr-1" />
                          Review
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Compact Timeline */}
                  <div className="space-y-2">
                    {order.timeline?.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 text-xs">
                        <div className={`w-2 h-2 rounded-full ${item.completed ? 'bg-primary' : 'bg-muted'}`} />
                        <span className={item.completed ? 'text-foreground' : 'text-muted-foreground'}>
                          {item.time} - {item.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="ghost" size="sm" className="flex-1 h-8 text-xs">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      Get Help
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 h-8 text-xs">
                      <Package className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredOrders?.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium mb-2">No orders found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {selectedTab === "all" ? "You haven't placed any orders yet" : `No ${selectedTab} orders found`}
                </p>
                {selectedTab === "all" && (
                  <Button onClick={() => navigate('/')}>
                    Start Shopping
                  </Button>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}