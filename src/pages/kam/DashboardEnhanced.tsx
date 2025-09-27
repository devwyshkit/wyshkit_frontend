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
  BusinessVendorCard, 
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar
} from "@/components/ui/unified-business-system";
import { 
  Users, 
  TrendingUp, 
  Star, 
  Eye, 
  Plus, 
  AlertCircle, 
  Package, 
  DollarSign, 
  Target,
  CheckCircle, 
  Clock, 
  AlertTriangle,
  BarChart3,
  Settings,
  Bell,
  Calendar,
  Filter,
  Download,
  MessageSquare,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

// Enhanced Mobile-First KAM Dashboard leveraging Customer UI Components
const KAMDashboardEnhanced = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Key Metrics - Following Customer UI DLS patterns
  const metrics = [
    {
      title: 'Vendors Managed',
      value: '25',
      icon: Users,
      trend: { direction: 'up' as const, value: '+3' },
      status: 'success' as const,
      description: 'Active vendors',
      role: 'kam' as const
    },
    {
      title: 'Revenue Target',
      value: '₹32L',
      icon: DollarSign,
      trend: { direction: 'up' as const, value: '+12%' },
      status: 'success' as const,
      description: 'of ₹50L target',
      role: 'kam' as const
    },
    {
      title: 'Orders Processed',
      value: '850',
      icon: Package,
      trend: { direction: 'up' as const, value: '+15%' },
      status: 'success' as const,
      description: 'this month',
      role: 'kam' as const
    },
    {
      title: 'Avg Rating',
      value: '4.6',
      icon: Star,
      trend: { direction: 'down' as const, value: '-0.1' },
      status: 'warning' as const,
      description: 'target: 4.8',
      role: 'kam' as const
    }
  ];

  // Recent activity timeline data
  const recentActivity = [
    {
      id: '1',
      title: 'New vendor onboarded',
      description: 'TechCrafts Studio - Electronics category',
      time: '1 hour ago',
      icon: Users,
      status: 'success'
    },
    {
      id: '2',
      title: 'Vendor performance review',
      description: 'Premium Gifts Co. - Excellent performance',
      time: '3 hours ago',
      icon: CheckCircle,
      status: 'success'
    },
    {
      id: '3',
      title: 'Contract renewal',
      description: 'Corporate Solutions - Contract extended',
      time: '1 day ago',
      icon: Target,
      status: 'info'
    },
    {
      id: '4',
      title: 'Vendor issue resolved',
      description: 'Gift Express - Payment delay resolved',
      time: '2 days ago',
      icon: AlertTriangle,
      status: 'warning'
    }
  ];

  // Quick actions data
  const quickActions = [
    {
      title: 'Onboard New Vendor',
      description: 'Add a new vendor to your portfolio',
      icon: Plus,
      action: () => navigate('/kam/onboarding'),
      variant: 'default' as const
    },
    {
      title: 'View Performance',
      description: 'Check vendor performance metrics',
      icon: TrendingUp,
      action: () => navigate('/kam/targets'),
      variant: 'outline' as const
    },
    {
      title: 'Manage Vendors',
      description: 'View and manage your vendors',
      icon: Users,
      action: () => navigate('/kam/vendors'),
      variant: 'outline' as const
    },
    {
      title: 'Analytics',
      description: 'View detailed analytics',
      icon: BarChart3,
      action: () => navigate('/kam/analytics'),
      variant: 'outline' as const
    }
  ];

  // Top performing vendors
  const topVendors = [
    {
      id: 'v1',
      name: 'Premium Gifts Co.',
      category: 'Gifts & Crafts',
      revenue: '₹8.5L',
      orders: 45,
      rating: 4.9,
      status: 'active' as const,
      growth: '+15%',
      lastContact: '2 days ago'
    },
    {
      id: 'v2',
      name: 'Corporate Solutions',
      category: 'Corporate Gifts',
      revenue: '₹6.2L',
      orders: 32,
      rating: 4.8,
      status: 'active' as const,
      growth: '+8%',
      lastContact: '1 day ago'
    },
    {
      id: 'v3',
      name: 'Gift Express',
      category: 'Electronics',
      revenue: '₹5.8L',
      orders: 28,
      rating: 4.7,
      status: 'active' as const,
      growth: '+12%',
      lastContact: '3 days ago'
    }
  ];

  // Target progress steps
  const targetSteps = [
    { id: '1', title: 'Q1 Revenue Target', description: '₹50L revenue target', status: 'completed' },
    { id: '2', title: 'Vendor Onboarding', description: '20 new vendors', status: 'current' },
    { id: '3', title: 'Customer Satisfaction', description: '4.8+ average rating', status: 'upcoming' },
    { id: '4', title: 'Order Volume', description: '1000+ orders monthly', status: 'upcoming' }
  ];

  const handleVendorAction = (vendorId: string, action: string) => {
    // TODO: Implement vendor action functionality
  };

  const handleViewVendor = (vendorId: string) => {
    navigate(`/kam/vendors/${vendorId}`);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <BusinessActionBar
          title="KAM Dashboard"
          subtitle="Manage your vendor portfolio and track performance"
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View Portfolio
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Vendor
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
              placeholder="Search vendors, orders, performance..."
              context="kam"
              variant="business"
              features={["voice", "filters", "recent"]}
            />
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <section>
          <BusinessSectionHeader
            title="Performance Overview"
            subtitle="Your KAM metrics and targets"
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
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="targets">Targets</TabsTrigger>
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

              {/* Top Performing Vendors */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Top Performing Vendors
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {topVendors?.map((vendor) => (
                    <div key={vendor.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium">{vendor.name}</p>
                        <p className="text-sm text-muted-foreground">{vendor.category}</p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-success/20 text-success">
                            {vendor.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{vendor.lastContact}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{vendor.revenue}</p>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-accent text-accent" />
                          <span className="text-sm">{vendor.rating}</span>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => handleViewVendor(vendor.id)}>
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Vendors Tab */}
          <TabsContent value="vendors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Vendor Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topVendors?.map((vendor) => (
                    <BusinessVendorCard
                      key={vendor.id}
                      id={vendor.id}
                      name={vendor.name}
                      category={vendor.category}
                      status={vendor.status}
                      revenue={vendor.revenue}
                      orders={vendor.orders}
                      rating={vendor.rating}
                      onAction={handleVendorAction}
                      onView={handleViewVendor}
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

          {/* Targets Tab */}
          <TabsContent value="targets" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Performance Targets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Stepper
                  steps={targetSteps}
                  orientation="vertical"
                />
              </CardContent>
            </Card>

            {/* Target Help */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How to improve vendor performance?</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3">
                    <p>Follow these strategies to improve vendor performance:</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Regular communication and feedback</li>
                      <li>Provide training and support</li>
                      <li>Set clear expectations and targets</li>
                      <li>Recognize and reward good performance</li>
                    </ol>
                    <Button size="sm" onClick={() => navigate('/kam/vendors')}>
                      Manage Vendors
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How to onboard new vendors?</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3">
                    <p>Streamline vendor onboarding process:</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Review vendor applications</li>
                      <li>Verify business documents</li>
                      <li>Conduct initial training</li>
                      <li>Set up vendor account and access</li>
                    </ol>
                    <Button size="sm" onClick={() => navigate('/kam/onboarding')}>
                      Start Onboarding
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

export default KAMDashboardEnhanced;
