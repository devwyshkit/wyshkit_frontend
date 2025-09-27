import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  BusinessActionBar,
  BusinessSectionHeader,
  BusinessGrid,
  BusinessStatsCard
} from '@/components/ui/unified-business-system';
import { 
  Target, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Users,
  DollarSign,
  Package,
  Star,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

// KAM Targets Page - Performance tracking and goal management
const KAMTargets = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for targets
  const targets = [
    {
      id: '1',
      title: 'Q1 Revenue Target',
      description: 'Achieve ₹50L revenue from managed vendors',
      target: 5000000,
      current: 3200000,
      period: 'Q1 2024',
      status: 'on-track',
      progress: 64,
      vendors: 12
    },
    {
      id: '2',
      title: 'Vendor Onboarding',
      description: 'Onboard 20 new premium vendors',
      target: 20,
      current: 15,
      period: 'Q1 2024',
      status: 'on-track',
      progress: 75,
      vendors: 15
    },
    {
      id: '3',
      title: 'Customer Satisfaction',
      description: 'Maintain 4.8+ average rating',
      target: 4.8,
      current: 4.6,
      period: 'Q1 2024',
      status: 'at-risk',
      progress: 96,
      vendors: 25
    },
    {
      id: '4',
      title: 'Order Volume',
      description: 'Process 1000+ orders monthly',
      target: 1000,
      current: 850,
      period: 'March 2024',
      status: 'on-track',
      progress: 85,
      vendors: 18
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track': return 'bg-success/20 text-success border-success/20';
      case 'at-risk': return 'bg-warning/20 text-warning border-warning/20';
      case 'behind': return 'bg-destructive/20 text-destructive border-destructive/20';
      default: return 'bg-muted text-muted-foreground border-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on-track': return CheckCircle;
      case 'at-risk': return AlertCircle;
      case 'behind': return Clock;
      default: return Clock;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <BusinessActionBar
          title="Performance Targets"
          subtitle="Track and manage your KAM performance goals"
          actions={
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              New Target
            </Button>
          }
        />

        {/* Key Metrics */}
        <section>
          <BusinessSectionHeader
            title="Performance Overview"
            subtitle="Current quarter performance metrics"
          />
          <BusinessGrid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="md">
            <BusinessStatsCard
              title="Revenue Target"
              value="₹32L"
              icon={DollarSign}
              trend={{ direction: 'up', value: '+12%' }}
              status="success"
              description="of ₹50L target"
              role="kam"
            />
            <BusinessStatsCard
              title="Vendors Managed"
              value="25"
              icon={Users}
              trend={{ direction: 'up', value: '+3' }}
              status="success"
              description="active vendors"
              role="kam"
            />
            <BusinessStatsCard
              title="Orders Processed"
              value="850"
              icon={Package}
              trend={{ direction: 'up', value: '+15%' }}
              status="success"
              description="this month"
              role="kam"
            />
            <BusinessStatsCard
              title="Avg Rating"
              value="4.6"
              icon={Star}
              trend={{ direction: 'down', value: '-0.1' }}
              status="warning"
              description="target: 4.8"
              role="kam"
            />
          </BusinessGrid>
        </section>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="targets">Active Targets</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Chart Placeholder */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Performance Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                    <p className="text-muted-foreground">Performance chart will be displayed here</p>
                  </div>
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
                <CardContent className="space-y-4">
                  {[
                    { name: "Premium Gifts Co.", revenue: "₹8.5L", orders: 45, rating: 4.9 },
                    { name: "Corporate Solutions", revenue: "₹6.2L", orders: 32, rating: 4.8 },
                    { name: "Gift Express", revenue: "₹5.8L", orders: 28, rating: 4.7 }
                  ].map((vendor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">{vendor.name}</p>
                        <p className="text-sm text-muted-foreground">{vendor.orders} orders</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{vendor.revenue}</p>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-accent text-accent" />
                          <span className="text-sm">{vendor.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Active Targets Tab */}
          <TabsContent value="targets" className="space-y-6">
            <BusinessGrid columns={{ mobile: 1, tablet: 1, desktop: 2 }} gap="md">
              {targets?.map((target) => {
                const StatusIcon = getStatusIcon(target.status);
                return (
                  <Card key={target.id} className="relative">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-lg">{target.title}</CardTitle>
                          <p className="text-sm text-muted-foreground">{target.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(target.status)}>
                            {target.status?.replace('-', ' ')}
                          </Badge>
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress</span>
                          <span className="font-medium">{target.progress}%</span>
                        </div>
                        <Progress value={target.progress} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Current</p>
                          <p className="font-semibold">
                            {typeof target.current === 'number' && target.current > 1000 
                              ? `₹${(target.current / 100000).toFixed(1)}L`
                              : target.current
                            }
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Target</p>
                          <p className="font-semibold">
                            {typeof target.target === 'number' && target.target > 1000 
                              ? `₹${(target.target / 100000).toFixed(1)}L`
                              : target.target
                            }
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {target.period}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          {target.vendors} vendors
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </BusinessGrid>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Target History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { period: 'Q4 2023', target: 'Revenue Target', achieved: '₹45L', target_value: '₹40L', status: 'exceeded' },
                    { period: 'Q3 2023', target: 'Vendor Onboarding', achieved: '18', target_value: '15', status: 'exceeded' },
                    { period: 'Q2 2023', target: 'Customer Satisfaction', achieved: '4.7', target_value: '4.5', status: 'exceeded' },
                    { period: 'Q1 2023', target: 'Order Volume', achieved: '750', target_value: '800', status: 'missed' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium">{item.target}</p>
                        <p className="text-sm text-muted-foreground">{item.period}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{item.achieved} / {item.target_value}</p>
                        <Badge 
                          className={
                            item.status === 'exceeded' 
                              ? 'bg-success/20 text-success' 
                              : 'bg-destructive/20 text-destructive'
                          }
                        >
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default KAMTargets;
