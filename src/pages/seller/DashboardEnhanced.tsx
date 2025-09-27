import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { GlobalSearch } from "@/components/ui/global-search";
import { DataTable } from "@/components/ui/data-table";
import { Stepper } from "@/components/ui/stepper";
import { Timeline } from "@/components/ui/timeline";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  BusinessStatsCard, 
  BusinessOrderCard, 
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar
} from "@/components/ui/unified-business-system";
import { 
  ShoppingBag, 
  TrendingUp, 
  Star, 
  Eye, 
  Plus, 
  AlertCircle, 
  Package, 
  DollarSign, 
  Users, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  BarChart3,
  Settings,
  Bell,
  Calendar,
  Filter,
  Download
} from "lucide-react";

// Enhanced Mobile-First Seller Dashboard leveraging Customer UI Components
const DashboardEnhanced = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Key Metrics - Following Customer UI DLS patterns
  const metrics = [
    {
      title: 'Total Sales',
      value: '₹1.2M',
      icon: TrendingUp,
      trend: { direction: 'up' as const, value: '+10%' },
      status: 'success' as const,
      description: 'Revenue this month',
      role: 'seller' as const
    },
    {
      title: 'New Orders',
      value: '250',
      icon: ShoppingBag,
      trend: { direction: 'up' as const, value: '+50' },
      status: 'info' as const,
      description: 'Orders today',
      role: 'seller' as const
    },
    {
      title: 'Avg Rating',
      value: '4.7',
      icon: Star,
      trend: { direction: 'stable' as const, value: '0%' },
      status: 'success' as const,
      description: 'Overall rating',
      role: 'seller' as const
    },
    {
      title: 'Products',
      value: '45',
      icon: Package,
      trend: { direction: 'up' as const, value: '+5' },
      status: 'info' as const,
      description: 'Active products',
      role: 'seller' as const
    }
  ];

  // Recent activity timeline data
  const recentActivity = [
    {
      id: '1',
      title: 'New order received',
      description: 'Order #WY001234 - Corporate T-Shirts (50 pieces)',
      time: '2 minutes ago',
      icon: ShoppingBag,
      status: 'success'
    },
    {
      id: '2',
      title: 'Product approved',
      description: 'Custom Mugs - Premium Quality approved by admin',
      time: '1 hour ago',
      icon: CheckCircle,
      status: 'success'
    },
    {
      id: '3',
      title: 'Payment received',
      description: '₹15,000 payment received for order #WY001230',
      time: '3 hours ago',
      icon: DollarSign,
      status: 'success'
    },
    {
      id: '4',
      title: 'Review received',
      description: '5-star review from TechCorp for Corporate Gifts',
      time: '1 day ago',
      icon: Star,
      status: 'info'
    }
  ];

  // Quick actions data
  const quickActions = [
    {
      title: 'Add New Product',
      description: 'List a new product in your store',
      icon: Plus,
      action: () => navigate('/seller/products'),
      variant: 'default' as const
    },
    {
      title: 'View Analytics',
      description: 'Check your sales performance',
      icon: TrendingUp,
      action: () => navigate('/seller/analytics'),
      variant: 'outline' as const
    },
    {
      title: 'Manage Orders',
      description: 'Process pending orders',
      icon: ShoppingBag,
      action: () => navigate('/seller/orders'),
      variant: 'outline' as const
    },
    {
      title: 'Store Settings',
      description: 'Update your store information',
      icon: Settings,
      action: () => navigate('/seller/settings'),
      variant: 'outline' as const
    }
  ];

  // Urgent Orders - Following Customer UI DLS patterns
  const urgentOrders = [
    {
      id: 'o1',
      title: 'Custom T-Shirts',
      subtitle: 'Client A',
      status: 'pending' as const,
      amount: 15000,
      timeAgo: '2h ago',
      priority: 'high' as const,
      description: 'Urgent order'
    },
    {
      id: 'o2',
      title: 'Birthday Hampers',
      subtitle: 'Client B',
      status: 'approved' as const,
      amount: 8000,
      timeAgo: '1d ago',
      priority: 'medium' as const,
      description: 'Ready for dispatch'
    },
    {
      id: 'o3',
      title: 'Corporate Gifts',
      subtitle: 'Client C',
      status: 'pending' as const,
      amount: 25000,
      timeAgo: '3h ago',
      priority: 'high' as const,
      description: 'Bulk order'
    }
  ];

  // Setup progress steps
  const setupSteps = [
    { id: '1', title: 'Business Profile', description: 'Complete your business information', status: 'completed' },
    { id: '2', title: 'Bank Details', description: 'Add payment information', status: 'completed' },
    { id: '3', title: 'First Product', description: 'List your first product', status: 'current' },
    { id: '4', title: 'Store Setup', description: 'Customize your store appearance', status: 'upcoming' }
  ];

  const handleOrderAction = (orderId: string, action: string) => {
    // TODO: Implement order action functionality
  };

  const handleViewOrder = (orderId: string) => {
    navigate(`/seller/orders/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <BusinessActionBar
          title="Seller Dashboard"
          subtitle="Manage your business and track performance"
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View Store
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </div>
          }
        />

        {/* Enhanced Search using Customer UI */}
        <Card>
          <CardContent className="p-4">
            <GlobalSearch
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={(query) => {
            // TODO: Implement search functionality
          }}
              placeholder="Search orders, products, customers..."
              context="seller"
              variant="business"
              features={["voice", "filters", "recent"]}
            />
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <section>
          <BusinessSectionHeader
            title="Performance Overview"
            subtitle="Your business metrics at a glance"
          />
          <BusinessGrid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="md">
            {metrics?.map((metric, index) => (
              <BusinessStatsCard
                key={index}
                title={metric.title}
                value={metric.value}
                icon={metric.icon}
                trend={metric.trend}
                status={metric.status}
                description={metric.description}
                role={metric.role}
              />
            ))}
          </BusinessGrid>
        </section>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="setup">Setup</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {quickActions?.map((action, index) => (
                    <Button
                      key={index}
                      variant={action.variant}
                      className="w-full justify-start h-auto p-4"
                      onClick={action.action}
                    >
                      <div className="flex items-center gap-3">
                        <action.icon className="h-5 w-5" />
                        <div className="text-left">
                          <p className="font-medium">{action.title}</p>
                          <p className="text-sm opacity-75">{action.description}</p>
                        </div>
                      </div>
                    </Button>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5" />
                    Recent Orders
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {urgentOrders?.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium">{order.title}</p>
                        <p className="text-sm text-muted-foreground">{order.subtitle}</p>
                        <div className="flex items-center gap-2">
                          <Badge 
                            className={
                              order.status === 'pending' 
                                ? 'bg-warning/20 text-warning' 
                                : 'bg-success/20 text-success'
                            }
                          >
                            {order.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{order.timeAgo}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{order.amount.toLocaleString()}</p>
                        <Button size="sm" variant="outline" onClick={() => handleViewOrder(order.id)}>
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Order Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {urgentOrders?.map((order) => (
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
                      onAction={handleOrderAction}
                      onView={handleViewOrder}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Timeline
                  items={recentActivity?.map(activity => ({
                    id: activity.id,
                    title: activity.title,
                    description: activity.description,
                    time: activity.time,
                    icon: activity.icon,
                    status: activity.status
                  }))}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Setup Tab */}
          <TabsContent value="setup" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Store Setup Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Stepper
                  steps={setupSteps}
                  orientation="vertical"
                />
              </CardContent>
            </Card>

            {/* Setup Help */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How to add your first product?</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3">
                    <p>Follow these steps to add your first product:</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Click on "Add New Product" in Quick Actions</li>
                      <li>Fill in product details and upload images</li>
                      <li>Set pricing and inventory</li>
                      <li>Submit for approval</li>
                    </ol>
                    <Button size="sm" onClick={() => navigate('/seller/products')}>
                      Start Adding Products
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How to customize your store?</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3">
                    <p>Customize your store appearance:</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Go to Store Settings</li>
                      <li>Upload your store logo and banner</li>
                      <li>Choose your store colors and theme</li>
                      <li>Add store description and policies</li>
                    </ol>
                    <Button size="sm" onClick={() => navigate('/seller/settings')}>
                      Customize Store
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DashboardEnhanced;
