import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, ShoppingBag, Eye, Users, Star, Download, Calendar, Target, Clock, Package } from "lucide-react";
import { ExportReportModal } from "@/components/seller/ExportReportModal";
import { useState } from "react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Mobile-First Analytics Dashboard for B2C Gifting Marketplace
// Knowledge Base: Sales overview chart, Top performing products, Customer insights, Revenue trends, Export functionality
const Analytics = () => {
  const [showExportModal, setShowExportModal] = useState(false);
  // Knowledge Base: Sales overview and key metrics
  const metrics = [
    { 
      label: "Total Revenue", 
      value: "₹1,45,280", 
      change: "+18%", 
      trend: "up", 
      period: "vs last month",
      icon: TrendingUp,
      color: "text-success"
    },
    { 
      label: "Orders", 
      value: "156", 
      change: "+12%", 
      trend: "up", 
      period: "this month",
      icon: ShoppingBag,
      color: "text-primary"
    },
    { 
      label: "Product Views", 
      value: "12,450", 
      change: "-5%", 
      trend: "down", 
      period: "last 30 days",
      icon: Eye,
      color: "text-secondary"
    },
    { 
      label: "Conversion Rate", 
      value: "3.2%", 
      change: "+0.8%", 
      trend: "up", 
      period: "vs last month",
      icon: Users,
      color: "text-accent"
    }
  ];

  // Knowledge Base: Top performing products
  const topProducts = [
    { name: "Corporate T-Shirts", orders: 45, revenue: "₹13,455", trend: "up", category: "Corporate" },
    { name: "Custom Coffee Mugs", orders: 38, revenue: "₹7,562", trend: "up", category: "Custom" },
    { name: "Birthday Hampers", orders: 29, revenue: "₹23,171", trend: "down", category: "Birthday" },
    { name: "Premium Notebooks", orders: 22, revenue: "₹3,278", trend: "up", category: "Stationery" },
    { name: "Diwali Gift Sets", orders: 18, revenue: "₹14,382", trend: "up", category: "Festival" }
  ];

  // Knowledge Base: Customer insights
  const customerInsights = [
    { metric: "Repeat Customers", value: "68%", description: "Customer retention rate", icon: Users },
    { metric: "Avg Order Value", value: "₹1,240", description: "Per transaction", icon: ShoppingBag },
    { metric: "Customer Rating", value: "4.8★", description: "Based on 127 reviews", icon: Star }
  ];

  // Knowledge Base: Order completion rates
  const performanceMetrics = [
    { label: "Order Completion Rate", value: 94, color: "bg-success" },
    { label: "On-time Delivery", value: 89, color: "bg-primary" },
    { label: "Preview Approval Rate", value: 96, color: "bg-secondary" },
    { label: "Customer Satisfaction", value: 92, color: "bg-accent" }
  ];

  const handleExport = (filters: any) => {
    // Handle export logic here
    // Export analytics with filters
  };

  return (
    <div className="p-4 pb-20 space-y-4 max-w-screen-xl mx-auto">
      {/* Header - Knowledge Base: Export functionality */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Store Analytics</h1>
          <p className="text-muted-foreground">Track your performance and growth</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 days
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:flex" onClick={() => setShowExportModal(true)}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics - Knowledge Base: Revenue trends */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics?.map((metric, index) => (
          <Card key={index} className="border">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <metric.icon className={`h-5 w-5 ${metric.color}`} />
                <Badge 
                  className={metric.trend === "up" ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"}
                >
                  {metric.trend === "up" ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                  {metric.change}
                </Badge>
              </div>
              <div>
                <p className="text-2xl font-semibold">{metric.value}</p>
                <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                <p className="text-xs text-muted-foreground">{metric.period}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sales Trend Chart - Knowledge Base: Sales overview chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Sales Trend (Last 30 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-lg flex items-center justify-center border-2 border-dashed border-muted">
            <div className="text-center">
              <TrendingUp className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-lg font-medium text-muted-foreground">Interactive Sales Chart</p>
              <p className="text-sm text-muted-foreground">Revenue trends, order patterns, and growth analytics</p>
              <p className="text-xs text-muted-foreground mt-2">Will integrate with real backend data</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Products - Knowledge Base: Top performing products */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Top Performing Products</CardTitle>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topProducts?.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-sm font-medium">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{product.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{product.orders} orders</span>
                      <span>•</span>
                      <Badge variant="outline" className="text-xs">{product.category}</Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">{product.revenue}</p>
                  <div className="flex items-center gap-1">
                    {product.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 text-success" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-destructive" />
                    )}
                    <span className={`text-xs ${product.trend === "up" ? "text-success" : "text-destructive"}`}>
                      {product.trend === "up" ? "↗" : "↘"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Customer Insights - Knowledge Base: Customer insights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {customerInsights?.map((insight, index) => (
          <Card key={index} className="border">
            <CardContent className="p-4 text-center">
              <insight.icon className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
              <p className="text-2xl font-semibold mb-1">{insight.value}</p>
              <p className="font-medium text-sm">{insight.metric}</p>
              <p className="text-xs text-muted-foreground">{insight.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Summary - Knowledge Base: Order completion rates */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Performance Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {performanceMetrics?.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{metric.label}</span>
                  <span className="font-medium">{metric.value}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${metric.color}`} 
                    style={{ width: `${metric.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="pt-4 border-t">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <p className="text-lg font-semibold">24</p>
                </div>
                <p className="text-sm text-muted-foreground">Active Products</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <p className="text-lg font-semibold">2.1h</p>
                </div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Target className="h-4 w-4 text-muted-foreground" />
                  <p className="text-lg font-semibold">₹1,240</p>
                </div>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="h-4 w-4 text-muted-foreground" />
                  <p className="text-lg font-semibold">127</p>
                </div>
                <p className="text-sm text-muted-foreground">Total Reviews</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export Modal */}
      <ExportReportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
      />
    </div>
  );
};

export default Analytics;