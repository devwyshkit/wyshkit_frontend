import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { useToast } from '@/hooks/use-toast';
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3, 
  PieChart,
  Download,
  Filter,
  Users,
  Store,
  DollarSign,
  ShoppingBag,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye
} from 'lucide-react';

const AdminAnalytics = () => {
  const { toast } = useToast();
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Mock analytics data
  const platformMetrics = {
    overview: {
      totalRevenue: { value: '₹2.4Cr', change: '+18%', trend: 'up' },
      totalOrders: { value: '8,934', change: '+12%', trend: 'up' },
      activeVendors: { value: '1,247', change: '+5%', trend: 'up' },
      avgOrderValue: { value: '₹2,689', change: '-3%', trend: 'down' }
    },
    vendorHealth: {
      highPerformers: 156,
      stable: 892,
      atRisk: 143,
      newVendors: 56,
      churnRate: '4.2%',
      avgOnboardingTime: '2.3 days'
    },
    kamPerformance: {
      avgApprovalTime: '2.8 hours',
      disputeResolutionRate: '94%',
      vendorSatisfaction: '4.6/5',
      teamEfficiency: '91%'
    },
    customerInsights: {
      repeatCustomers: '68%',
      avgLifetimeValue: '₹8,450',
      satisfactionScore: '4.4/5',
      conversionRate: '3.2%'
    }
  };

  const topPerformingVendors = [
    { name: 'Elite Gifts Pro', revenue: '₹12.4L', orders: 234, growth: '+23%', category: 'Corporate' },
    { name: 'Custom Creations', revenue: '₹9.8L', orders: 189, growth: '+18%', category: 'Personalized' },
    { name: 'Premium Hampers', revenue: '₹8.5L', orders: 156, growth: '+15%', category: 'Hampers' },
    { name: 'TechGifts Studio', revenue: '₹7.2L', orders: 143, growth: '+12%', category: 'Electronics' },
    { name: 'Festive Collections', revenue: '₹6.9L', orders: 128, growth: '+9%', category: 'Seasonal' }
  ];

  const categoryPerformance = [
    { category: 'Corporate Gifts', revenue: '₹45.2L', share: '32%', growth: '+15%' },
    { category: 'Personalized Items', revenue: '₹32.8L', share: '23%', growth: '+22%' },
    { category: 'Premium Hampers', revenue: '₹28.1L', share: '20%', growth: '+8%' },
    { category: 'Electronics', revenue: '₹21.5L', share: '15%', growth: '+18%' },
    { category: 'Seasonal/Festival', revenue: '₹14.3L', share: '10%', growth: '+35%' }
  ];

  const recentAlerts = [
    { type: 'performance', message: 'Vendor churn rate above 5% threshold', severity: 'high', time: '2h ago' },
    { type: 'financial', message: 'Payment gateway processing delays', severity: 'medium', time: '4h ago' },
    { type: 'operational', message: 'KAM team efficiency below 90%', severity: 'medium', time: '6h ago' },
    { type: 'growth', message: 'New vendor registrations down 15%', severity: 'low', time: '1d ago' }
  ];

  const handleExportReport = (type: string) => {
    toast({
      title: "Report Generated",
      description: `${type} analytics report has been exported successfully.`,
    });
  };

  const getMetricIcon = (metric: string) => {
    switch (metric) {
      case 'revenue': return DollarSign;
      case 'orders': return ShoppingBag;
      case 'vendors': return Store;
      case 'customers': return Users;
      default: return BarChart3;
    }
  };

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'text-success' : 'text-destructive';
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? TrendingUp : TrendingDown;
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-destructive/20 text-destructive';
      case 'medium': return 'bg-accent/20 text-accent';
      case 'low': return 'bg-warning/20 text-warning';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Platform Analytics</h1>
          <p className="text-muted-foreground">Business intelligence and performance insights</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => handleExportReport('Platform Summary')}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(platformMetrics.overview).map(([key, data]) => {
          const Icon = getMetricIcon(key);
          const TrendIcon = getTrendIcon(data.trend);
          return (
            <Card key={key}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground capitalize">
                      {key?.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-2xl font-bold">{data.value}</p>
                    <div className={`flex items-center gap-1 text-sm ${getTrendColor(data.trend)}`}>
                      <TrendIcon className="h-3 w-3" />
                      <span>{data.change}</span>
                    </div>
                  </div>
                  <Icon className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vendors">Vendor Health</TabsTrigger>
          <TabsTrigger value="performance">KAM Performance</TabsTrigger>
          <TabsTrigger value="customers">Customer Insights</TabsTrigger>
          <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Revenue Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Revenue growth chart</p>
                    <p className="text-sm">Monthly: ₹2.4Cr (+18%) | Daily: ₹8.9L</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Categories */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Category Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categoryPerformance?.map((category, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{category.category}</span>
                          <Badge variant="outline" className="text-xs">{category.share}</Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-muted-foreground">{category.revenue}</span>
                          <span className="text-xs text-success">{category.growth}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Performing Vendors */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Vendors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topPerformingVendors?.map((vendor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{vendor.name}</p>
                        <p className="text-sm text-muted-foreground">{vendor.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{vendor.revenue}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{vendor.orders} orders</span>
                        <span className="text-success">{vendor.growth}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.vendorHealth.highPerformers}</p>
                    <p className="text-sm text-muted-foreground">High Performers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.vendorHealth.stable}</p>
                    <p className="text-sm text-muted-foreground">Stable Vendors</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.vendorHealth.atRisk}</p>
                    <p className="text-sm text-muted-foreground">At Risk</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Store className="h-5 w-5 text-secondary" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.vendorHealth.newVendors}</p>
                    <p className="text-sm text-muted-foreground">New This Month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Vendor Health Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Churn Rate</span>
                  <span className="font-medium text-accent">{platformMetrics.vendorHealth.churnRate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Avg Onboarding Time</span>
                  <span className="font-medium">{platformMetrics.vendorHealth.avgOnboardingTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Vendors</span>
                  <span className="font-medium">{platformMetrics.vendorHealth.highPerformers + platformMetrics.vendorHealth.stable}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vendor Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <PieChart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Vendor performance distribution</p>
                    <p className="text-sm">72% performing above average</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.kamPerformance.avgApprovalTime}</p>
                    <p className="text-sm text-muted-foreground">Avg Approval Time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.kamPerformance.disputeResolutionRate}</p>
                    <p className="text-sm text-muted-foreground">Resolution Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-secondary" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.kamPerformance.vendorSatisfaction}</p>
                    <p className="text-sm text-muted-foreground">Vendor Satisfaction</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.kamPerformance.teamEfficiency}</p>
                    <p className="text-sm text-muted-foreground">Team Efficiency</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>KAM Team Performance Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>KAM performance trends over time</p>
                  <p className="text-sm">Efficiency up 5% this quarter</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-success" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.customerInsights.repeatCustomers}</p>
                    <p className="text-sm text-muted-foreground">Repeat Customers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.customerInsights.avgLifetimeValue}</p>
                    <p className="text-sm text-muted-foreground">Avg Lifetime Value</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.customerInsights.satisfactionScore}</p>
                    <p className="text-sm text-muted-foreground">Satisfaction Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-2xl font-bold">{platformMetrics.customerInsights.conversionRate}</p>
                    <p className="text-sm text-muted-foreground">Conversion Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Behavior Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Customer behavior and preferences analysis</p>
                  <p className="text-sm">Corporate gifts trending +22%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Forecasting</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Revenue forecasting model</p>
                  <p className="text-sm">Projected Q4: ₹3.2Cr (+25% growth)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Growth Predictions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Next Quarter Revenue</span>
                  <span className="font-medium text-success">₹3.2Cr (+25%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Vendor Growth</span>
                  <span className="font-medium text-primary">+180 vendors</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Market Expansion</span>
                  <span className="font-medium text-secondary">3 new cities</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Factors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Seasonal Impact</span>
                  <Badge className="bg-accent/20 text-accent">Medium</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Competition</span>
                  <Badge className="bg-warning/20 text-warning">Low</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Supply Chain</span>
                  <Badge className="bg-success/20 text-success">Stable</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Automated Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Automated Insights & Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAlerts?.map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-4 w-4 text-accent" />
                  <div>
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getAlertColor(alert.severity)}>
                    {alert.severity}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminAnalytics;