import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Package, 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Phone, 
  MessageCircle,
  Search,
  Eye,
  Navigation
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Global E-commerce Order Tracking - Domino's/Amazon Style
// Real-time order status with live tracking

interface OrderStatus {
  id: string;
  status: "placed" | "confirmed" | "preparing" | "ready" | "picked_up" | "out_for_delivery" | "delivered";
  timestamp: string;
  message: string;
  location?: string;
}

interface Order {
  id: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    image: string;
  }>;
  total: number;
  vendor: {
    name: string;
    phone: string;
    address: string;
  };
  deliveryAddress: string;
  placedAt: string;
  estimatedDelivery: string;
  statuses: OrderStatus[];
  currentStatus: OrderStatus["status"];
  trackingUrl?: string;
  deliveryPartner?: {
    name: string;
    phone: string;
    vehicle: string;
  };
}

export default function TrackOrder() {
  const navigate = useNavigate();
  const [orderIdInput, setOrderIdInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock order data
  const mockOrder: Order = {
    id: "WY001234",
    items: [
      { name: "Premium Coffee Mug", quantity: 1, price: 299, image: "/placeholder.svg" },
      { name: "Gift Wrapping", quantity: 1, price: 25, image: "/placeholder.svg" }
    ],
    total: 324,
    vendor: {
      name: "QuickGifts",
      phone: "+91 98765 43210",
      address: "Shop 12, MG Road, Bangalore"
    },
    deliveryAddress: "Tech Park, Whitefield, Bangalore - 560066",
    placedAt: "2024-01-15T14:30:00Z",
    estimatedDelivery: "2024-01-15T18:30:00Z",
    currentStatus: "out_for_delivery",
    deliveryPartner: {
      name: "Rajesh Kumar",
      phone: "+91 87654 32109",
      vehicle: "KA-01-AB-1234"
    },
    statuses: [
      {
        id: "1",
        status: "placed",
        timestamp: "2024-01-15T14:30:00Z",
        message: "Order placed successfully"
      },
      {
        id: "2", 
        status: "confirmed",
        timestamp: "2024-01-15T14:35:00Z",
        message: "Vendor confirmed your order"
      },
      {
        id: "3",
        status: "preparing",
        timestamp: "2024-01-15T15:00:00Z",
        message: "Your order is being prepared"
      },
      {
        id: "4",
        status: "ready",
        timestamp: "2024-01-15T15:30:00Z",
        message: "Order ready for pickup"
      },
      {
        id: "5",
        status: "picked_up",
        timestamp: "2024-01-15T16:00:00Z",
        message: "Order picked up by delivery partner"
      },
      {
        id: "6",
        status: "out_for_delivery",
        timestamp: "2024-01-15T16:30:00Z",
        message: "Out for delivery",
        location: "Near Marathahalli Bridge"
      }
    ]
  };

  const handleTrackOrder = async () => {
    if (!orderIdInput?.trim()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (orderIdInput === "WY001234") {
        setCurrentOrder(mockOrder);
      } else {
        setCurrentOrder(null);
      }
      setIsLoading(false);
    }, 1000);
  };

  const getStatusIcon = (status: OrderStatus["status"]) => {
    switch (status) {
      case "placed": return Package;
      case "confirmed": return CheckCircle;
      case "preparing": return Clock;
      case "ready": return Package;
      case "picked_up": return Truck;
      case "out_for_delivery": return Navigation;
      case "delivered": return CheckCircle;
      default: return Package;
    }
  };

  const getStatusColor = (status: OrderStatus["status"], isCurrent: boolean) => {
    if (!isCurrent) return "text-muted-foreground";
    
    switch (status) {
      case "delivered": return "text-success";
      case "out_for_delivery": return "text-primary";
      default: return "text-primary";
    }
  };

  const isStatusCompleted = (status: OrderStatus["status"], currentStatus: OrderStatus["status"]) => {
    const statusOrder = ["placed", "confirmed", "preparing", "ready", "picked_up", "out_for_delivery", "delivered"];
    return statusOrder.indexOf(status) <= statusOrder.indexOf(currentStatus);
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Package className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Track Your Order</h1>
        </div>
        <p className="text-muted-foreground">
          Enter your order ID and phone number to track your order in real-time
        </p>
      </div>

      <Tabs defaultValue="track" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="track">Track Order</TabsTrigger>
          <TabsTrigger value="recent">Recent Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="track">
          {/* Order Tracking Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Enter Order Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Order ID *</label>
                  <Input
                    value={orderIdInput}
                    onChange={(e) => setOrderIdInput(e.target.value)}
                    placeholder="WY001234"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number *</label>
                  <Input
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              
              <Button 
                onClick={handleTrackOrder} 
                disabled={isLoading || !orderIdInput?.trim()}
                className="w-full"
                size="lg"
              >
                {isLoading ? "Tracking..." : "Track Order"}
              </Button>
              
              <div className="text-center text-sm text-muted-foreground">
                Don't have your order ID? <Button variant="link" className="p-0 h-auto">Check your email</Button>
              </div>
            </CardContent>
          </Card>

          {/* Order Status */}
          {currentOrder && (
            <div className="space-y-6">
              {/* Order Header */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold">Order #{currentOrder.id}</h2>
                      <p className="text-muted-foreground">
                        Placed on {new Date(currentOrder.placedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge 
                      variant={currentOrder.currentStatus === "delivered" ? "default" : "secondary"}
                      className="text-sm px-3 py-1"
                    >
                      {currentOrder.currentStatus?.replace("_", " ").toUpperCase()}
                    </Badge>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Order Progress</span>
                      <span className="text-sm text-muted-foreground">
                        ETA: {new Date(currentOrder.estimatedDelivery).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(currentOrder.statuses?.length / 7) * 100}%` 
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Live Tracking */}
              {currentOrder.currentStatus === "out_for_delivery" && currentOrder.deliveryPartner && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Navigation className="h-5 w-5" />
                      Live Tracking
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                          <Truck className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Your delivery partner</p>
                          <p className="text-sm text-muted-foreground">
                            {currentOrder.deliveryPartner.name} • {currentOrder.deliveryPartner.vehicle}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-2" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Chat
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>Last location: Near Marathahalli Bridge</span>
                      <span>•</span>
                      <span>2 mins ago</span>
                    </div>

                    <Button variant="outline" className="w-full">
                      <Navigation className="h-4 w-4 mr-2" />
                      View on Map
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Order Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentOrder.statuses?.map((status, index) => {
                      const StatusIcon = getStatusIcon(status.status);
                      const isCompleted = isStatusCompleted(status.status, currentOrder.currentStatus);
                      const isCurrent = status.status === currentOrder.currentStatus;
                      
                      return (
                        <div key={status.id} className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 
                            ${isCompleted ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                            <StatusIcon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className={`font-medium ${getStatusColor(status.status, isCurrent)}`}>
                                {status.message}
                                {isCurrent && <Badge variant="secondary" className="ml-2 text-xs">Current</Badge>}
                              </p>
                              <span className="text-sm text-muted-foreground">
                                {new Date(status.timestamp).toLocaleTimeString([], { 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })}
                              </span>
                            </div>
                            {status.location && (
                              <p className="text-sm text-muted-foreground mt-1">
                                Location: {status.location}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentOrder.items?.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg bg-muted"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold">₹{item.price}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between font-semibold">
                      <span>Total Amount</span>
                      <span>₹{currentOrder.total}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Vendor & Delivery Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Vendor Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="font-medium">{currentOrder.vendor.name}</p>
                    <p className="text-sm text-muted-foreground">{currentOrder.vendor.address}</p>
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Vendor
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Delivery Address</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{currentOrder.deliveryAddress}</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      View on Map
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {currentOrder === null && orderIdInput && !isLoading && (
            <Card>
              <CardContent className="p-6 text-center">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Order not found</h3>
                <p className="text-muted-foreground mb-4">
                  Please check your order ID and phone number, or contact support if you need help.
                </p>
                <Button variant="outline">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="recent">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <p className="text-muted-foreground">Your recent orders from the last 30 days</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[mockOrder].map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Package className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Order #{order.id}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.items?.length} items • ₹{order.total} • {order.vendor.name}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">{order.currentStatus?.replace("_", " ")}</Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(order.placedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}