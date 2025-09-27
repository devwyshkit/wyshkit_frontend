import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Star, Target, Users, ShoppingCart, Calendar, Award } from 'lucide-react';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface VendorPerformance {
  id: string;
  vendorName: string;
  category: string;
  monthlyRevenue: number;
  revenueGrowth: number;
  orderCount: number;
  orderGrowth: number;
  rating: number;
  ratingTrend: number;
  customerRetention: number;
  conversionRate: number;
  responseTime: number;
  complianceScore: number;
  lastContact: Date;
  tier: 'gold' | 'silver' | 'bronze';
}

const mockPerformanceData: VendorPerformance[] = [
  {
    id: '1',
    vendorName: 'Creative Prints Studio',
    category: 'Custom Printing',
    monthlyRevenue: 85000,
    revenueGrowth: 15.3,
    orderCount: 156,
    orderGrowth: 12.8,
    rating: 4.7,
    ratingTrend: 0.2,
    customerRetention: 78,
    conversionRate: 23.5,
    responseTime: 2.3,
    complianceScore: 92,
    lastContact: new Date('2024-11-18'),
    tier: 'gold'
  },
  {
    id: '2',
    vendorName: 'TechGifts Hub',
    category: 'Electronics',
    monthlyRevenue: 125000,
    revenueGrowth: -5.2,
    orderCount: 89,
    orderGrowth: -8.1,
    rating: 4.2,
    ratingTrend: -0.3,
    customerRetention: 65,
    conversionRate: 18.7,
    responseTime: 4.1,
    complianceScore: 88,
    lastContact: new Date('2024-11-20'),
    tier: 'silver'
  },
  {
    id: '3',
    vendorName: 'Festive Hampers Co',
    category: 'Gift Hampers',
    monthlyRevenue: 67000,
    revenueGrowth: 28.6,
    orderCount: 203,
    orderGrowth: 35.2,
    rating: 4.5,
    ratingTrend: 0.4,
    customerRetention: 82,
    conversionRate: 31.2,
    responseTime: 1.8,
    complianceScore: 95,
    lastContact: new Date('2024-11-15'),
    tier: 'gold'
  }
];

export const VendorPerformanceAnalytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('revenue');

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'gold': return 'text-warning bg-warning/10 border-warning/20';
      case 'silver': return 'text-muted-foreground bg-muted border-muted';
      case 'bronze': return 'text-accent bg-accent/10 border-accent/20';
      default: return 'text-muted-foreground bg-muted border-muted';
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'gold': return <Award className="h-4 w-4" />;
      case 'silver': return <Star className="h-4 w-4" />;
      case 'bronze': return <Target className="h-4 w-4" />;
      default: return <Users className="h-4 w-4" />;
    }
  };

  const getTrendIcon = (value: number) => {
    return value > 0 ? (
      <TrendingUp className="h-4 w-4 text-success" />
    ) : (
      <TrendingDown className="h-4 w-4 text-destructive" />
    );
  };

  const getTrendColor = (value: number) => {
    return value > 0 ? 'text-success' : 'text-destructive';
  };

  const filteredVendors = mockPerformanceData?.filter(vendor =>
    selectedCategory === 'all' || vendor.category === selectedCategory
  );

  const totalRevenue = filteredVendors?.reduce((sum, v) => sum + v.monthlyRevenue, 0);
  const avgRating = filteredVendors?.reduce((sum, v) => sum + v.rating, 0) / filteredVendors?.length;
  const totalOrders = filteredVendors?.reduce((sum, v) => sum + v.orderCount, 0);

  return (
    <div className="space-y-6">
      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <ShoppingCart className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium">Total Revenue</p>
                <p className="text-2xl font-bold">₹{(totalRevenue / 100)?.toLocaleString() || 0}</p>
                <p className="text-xs text-success">+12.5% vs last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Star className="h-8 w-8 text-warning" />
              <div>
                <p className="text-sm font-medium">Avg Rating</p>
                <p className="text-2xl font-bold">{avgRating.toFixed(1)}</p>
                <p className="text-xs text-success">+0.1 vs last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-success" />
              <div>
                <p className="text-sm font-medium">Total Orders</p>
                <p className="text-2xl font-bold">{totalOrders?.toLocaleString() || 0}</p>
                <p className="text-xs text-success">+18.3% vs last month</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-secondary" />
              <div>
                <p className="text-sm font-medium">Active Vendors</p>
                <p className="text-2xl font-bold">{filteredVendors?.length}</p>
                <p className="text-xs text-success">2 new this month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Custom Printing">Custom Printing</SelectItem>
            <SelectItem value="Electronics">Electronics</SelectItem>
            <SelectItem value="Gift Hampers">Gift Hampers</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="revenue">Sort by Revenue</SelectItem>
            <SelectItem value="growth">Sort by Growth</SelectItem>
            <SelectItem value="rating">Sort by Rating</SelectItem>
            <SelectItem value="orders">Sort by Orders</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Performance Analytics */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="detailed">Detailed Analytics</TabsTrigger>
          <TabsTrigger value="growth">Growth Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4">
            {filteredVendors?.map(vendor => (
              <Card key={vendor.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg border ${getTierColor(vendor.tier)}`}>
                        {getTierIcon(vendor.tier)}
                      </div>
                      <div>
                        <h4 className="font-semibold">{vendor.vendorName}</h4>
                        <p className="text-sm text-muted-foreground">{vendor.category}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className={getTierColor(vendor.tier)}>
                            {vendor.tier?.toUpperCase()} TIER
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-accent text-accent" />
                            <span className="text-sm font-medium">{vendor.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                      <p className="text-2xl font-bold">₹{(vendor.monthlyRevenue / 100)?.toLocaleString() || 0}</p>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(vendor.revenueGrowth)}
                        <span className={`text-sm font-medium ${getTrendColor(vendor.revenueGrowth)}`}>
                          {vendor.revenueGrowth > 0 ? '+' : ''}{vendor.revenueGrowth}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Orders</p>
                      <p className="text-lg font-semibold">{vendor.orderCount?.toLocaleString() || 0}</p>
                      <p className={`text-xs ${getTrendColor(vendor.orderGrowth)}`}>
                        {vendor.orderGrowth > 0 ? '+' : ''}{vendor.orderGrowth}%
                      </p>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Conversion</p>
                      <p className="text-lg font-semibold">{vendor.conversionRate}%</p>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Retention</p>
                      <p className="text-lg font-semibold">{vendor.customerRetention}%</p>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Response</p>
                      <p className="text-lg font-semibold">{vendor.responseTime}h</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Compliance Score</span>
                      <span className="font-medium">{vendor.complianceScore}%</span>
                    </div>
                    <Progress value={vendor.complianceScore} />
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Last contact: {vendor.lastContact.toLocaleDateString()}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Contact</Button>
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">Schedule Review</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="detailed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Vendor</th>
                      <th className="text-right p-2">Revenue</th>
                      <th className="text-right p-2">Growth</th>
                      <th className="text-right p-2">Orders</th>
                      <th className="text-right p-2">Rating</th>
                      <th className="text-right p-2">Conversion</th>
                      <th className="text-right p-2">Compliance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVendors?.map(vendor => (
                      <tr key={vendor.id} className="border-b">
                        <td className="p-2">
                          <div>
                            <p className="font-medium">{vendor.vendorName}</p>
                            <p className="text-xs text-muted-foreground">{vendor.category}</p>
                          </div>
                        </td>
                        <td className="text-right p-2 font-medium">
                          ₹{(vendor.monthlyRevenue / 100)?.toLocaleString() || 0}
                        </td>
                        <td className={`text-right p-2 font-medium ${getTrendColor(vendor.revenueGrowth)}`}>
                          {vendor.revenueGrowth > 0 ? '+' : ''}{vendor.revenueGrowth}%
                        </td>
                        <td className="text-right p-2">{vendor.orderCount?.toLocaleString() || 0}</td>
                        <td className="text-right p-2">{vendor.rating}</td>
                        <td className="text-right p-2">{vendor.conversionRate}%</td>
                        <td className="text-right p-2">{vendor.complianceScore}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="growth" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Top Growth Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredVendors
                    .sort((a, b) => b.revenueGrowth - a.revenueGrowth)
                    .slice(0, 3)
                    .map((vendor, index) => (
                      <div key={vendor.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{vendor.vendorName}</p>
                            <p className="text-sm text-muted-foreground">{vendor.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${getTrendColor(vendor.revenueGrowth)}`}>
                            +{vendor.revenueGrowth}%
                          </p>
                          <p className="text-sm text-muted-foreground">
                            ₹{(vendor.monthlyRevenue / 100)?.toLocaleString() || 0}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Needs Attention</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredVendors
                    .filter(v => v.revenueGrowth < 0 || v.rating < 4.0 || v.complianceScore < 80)
                    .slice(0, 3)
                    .map(vendor => (
                      <div key={vendor.id} className="flex items-center justify-between p-3 border border-warning/20 bg-warning/10 rounded-lg">
                        <div>
                          <p className="font-medium">{vendor.vendorName}</p>
                          <div className="flex gap-2 mt-1">
                            {vendor.revenueGrowth < 0 && (
                              <Badge variant="destructive" className="text-xs">Declining Revenue</Badge>
                            )}
                            {vendor.rating < 4.0 && (
                              <Badge variant="destructive" className="text-xs">Low Rating</Badge>
                            )}
                            {vendor.complianceScore < 80 && (
                              <Badge variant="destructive" className="text-xs">Compliance Risk</Badge>
                            )}
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Take Action
                        </Button>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};