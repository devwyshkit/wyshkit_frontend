import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChartContainer } from '@/components/ui/chart';
import { 
  TrendingUp, 
  TrendingDown,
  Users, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  Target
} from 'lucide-react';
import { ExportReportModal } from '@/components/seller/ExportReportModal';
import { toast } from '@/hooks/use-toast';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
const KAMAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const performanceMetrics = [
    { 
      label: 'Portfolio Revenue', 
      value: '₹45.2L', 
      change: '+15%', 
      trend: 'up' as const,
      description: 'Total revenue from assigned vendors'
    },
    { 
      label: 'Avg Approval Time', 
      value: '2.3hrs', 
      change: '-0.5hrs', 
      trend: 'up' as const,
      description: 'Average time to approve vendors'
    },
    { 
      label: 'Vendor Growth', 
      value: '23%', 
      change: '+8%', 
      trend: 'up' as const,
      description: 'Month-over-month growth rate'
    },
    { 
      label: 'Dispute Resolution', 
      value: '1.2 days', 
      change: '-0.3 days', 
      trend: 'up' as const,
      description: 'Average resolution time'
    }
  ];

  const vendorPerformance = [
    { name: 'TechGifts Studio', revenue: 185000, growth: 25, rating: 4.6, status: 'excellent' },
    { name: 'GiftCraft Solutions', revenue: 125000, growth: 15, rating: 4.3, status: 'good' },
    { name: 'PrintWorks Ltd', revenue: 78000, growth: 12, rating: 4.1, status: 'good' },
    { name: 'Creative Prints', revenue: 45000, growth: -8, rating: 3.8, status: 'attention' },
    { name: 'Office Gifts Pro', revenue: 89000, growth: 18, rating: 4.2, status: 'good' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-success/20 text-success';
      case 'good': return 'bg-primary/20 text-primary';
      case 'attention': return 'bg-accent/20 text-accent';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">KAM Analytics</h1>
          <p className="text-muted-foreground">Track your performance and vendor portfolio</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsExportModalOpen(true)}>
            <Download className="h-4 w-4 mr-1" />
            Export Report
          </Button>
          <div className="flex gap-1">
            {['7d', '30d', '90d'].map((period) => (
              <Button
                key={period}
                variant={selectedPeriod === period ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPeriod(period)}
              >
                {period}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* KAM Performance Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics?.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">{metric.label}</span>
                <div className="flex items-center gap-1">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-success" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  )}
                  <span className={`text-xs ${metric.trend === 'up' ? 'text-success' : 'text-destructive'}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="performance" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="vendors">Vendor Portfolio</TabsTrigger>
          <TabsTrigger value="disputes">Dispute Analytics</TabsTrigger>
          <TabsTrigger value="trends">Growth Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Approval Performance Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Approval Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Approval time trends</p>
                    <p className="text-sm">Target: &lt;2hrs | Current: 2.3hrs</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Contribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Revenue Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <PieChart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Portfolio contribution</p>
                    <p className="text-sm">₹45.2L total | 18% of platform</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Goals */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Goals Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Vendor Revenue Growth</span>
                    <span>76% (₹34.5L / ₹45L target)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '76%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>New Vendor Onboarding</span>
                    <span>60% (3 / 5 target)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Dispute Resolution Time</span>
                    <span>92% (&lt; 2 day target)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Portfolio Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {vendorPerformance?.map((vendor, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium">{vendor.name}</h4>
                        <Badge className={getStatusColor(vendor.status)}>
                          {vendor.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <span>Revenue: ₹{(vendor.revenue / 1000).toFixed(0)}K</span>
                        <span className={`flex items-center gap-1 ${vendor.growth > 0 ? 'text-success' : 'text-destructive'}`}>
                          {vendor.growth > 0 ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : (
                            <TrendingDown className="h-4 w-4" />
                          )}
                          {Math.abs(vendor.growth)}%
                        </span>
                        <span>Rating: {vendor.rating}⭐</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="disputes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Resolution Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Resolved</span>
                    <span className="font-medium">18</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Avg Resolution Time</span>
                    <span className="font-medium">1.2 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                    <span className="font-medium text-success">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Escalated to Admin</span>
                    <span className="font-medium text-accent">2</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Dispute Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Quality Issues</span>
                    <span className="font-medium">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Damaged Items</span>
                    <span className="font-medium">5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Wrong Design</span>
                    <span className="font-medium">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Delivery Delays</span>
                    <span className="font-medium">2</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Monthly Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-32 flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <BarChart3 className="h-8 w-8 mx-auto mb-1 opacity-50" />
                    <p className="text-sm">Dispute trends</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Growth Trends Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg mb-2">Portfolio Growth Trends</p>
                  <div className="grid grid-cols-2 gap-8 text-sm">
                    <div>
                      <p className="font-medium">Revenue Growth</p>
                      <p className="text-2xl font-bold text-success">+23%</p>
                      <p className="text-muted-foreground">vs last quarter</p>
                    </div>
                    <div>
                      <p className="font-medium">Vendor Efficiency</p>
                      <p className="text-2xl font-bold text-primary">+18%</p>
                      <p className="text-muted-foreground">improvement</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Export Modal */}
      <ExportReportModal 
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={(filters) => {
          // KAM analytics export with filters
          setIsExportModalOpen(false);
        }}
      />
    </div>
  );
};

export default KAMAnalytics;