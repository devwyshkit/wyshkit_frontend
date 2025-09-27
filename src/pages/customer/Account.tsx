import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  Package, 
  Heart, 
  HelpCircle, 
  Wallet, 
  Settings, 
  ChevronRight,
  Star,
  Edit
} from "lucide-react";

export default function Account() {
  const navigate = useNavigate();

  const user = {
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 9876543210",
    memberSince: "Nov 2024",
    totalOrders: 5,
    walletBalance: 250
  };

  const quickActions = [
    { icon: Package, label: "Track Orders", href: "/orders", count: 2 },
    { icon: Heart, label: "Favorites", href: "/saved", count: 8 },
    { icon: HelpCircle, label: "Help Support", href: "/help" },
    { icon: Wallet, label: "Wallet", href: "/wallet", balance: user.walletBalance }
  ];

  const recentOrders = [
    {
      id: "WY001234",
      date: "Dec 10",
      vendor: "QuickGifts",
      total: 385,
      status: "Delivered"
    },
    {
      id: "WY001233", 
      date: "Dec 8",
      vendor: "OfficeGifts",
      total: 12699,
      status: "Delivered"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 p-4">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
            className="h-10 w-10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">My Account</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>PS</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-semibold">{user.name}</h2>
                <p className="text-muted-foreground">{user.email}</p>
                <p className="text-sm text-muted-foreground">
                  Member since {user.memberSince} • {user.totalOrders} orders completed
                </p>
              </div>
              <Button variant="ghost" size="icon">
                <Edit className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          {quickActions?.map((action) => (
            <Card 
              key={action.href}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(action.href)}
            >
              <CardContent className="p-4 text-center">
                <action.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-medium text-sm">{action.label}</h3>
                {action.count && (
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {action.count}
                  </Badge>
                )}
                {action.balance && (
                  <p className="text-sm font-semibold text-primary mt-1">
                    ₹{action.balance}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentOrders?.map((order) => (
              <div 
                key={order.id}
                className="flex items-center justify-between p-3 border border-border/50 rounded-lg cursor-pointer hover:bg-muted/50"
                onClick={() => navigate(`/orders/${order.id}`)}
              >
                <div>
                  <p className="font-medium text-sm">{order.date} • {order.vendor}</p>
                  <p className="text-xs text-muted-foreground">₹{order.total} • {order.status}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
            <Button variant="ghost" className="w-full" onClick={() => navigate("/orders")}>
              View All Orders
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}