import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  TrendingUp,
  TrendingDown,
  Clock,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  UserPlus,
  Settings,
  Eye
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
const AdminKAMManagement = () => {
  const [selectedKAM, setSelectedKAM] = useState<string | null>(null);

  const kamTeam = [
    {
      id: 'kam1',
      name: 'Sarah M.',
      email: 'sarah.m@wyshkit.com',
      phone: '+91-98765-43210',
      assignedVendors: 47,
      efficiency: 95,
      avgApprovalTime: 2.3,
      activeDisputes: 2,
      monthlyTarget: 50,
      performance: 'excellent',
      joinDate: '2023-01-15',
      specialization: 'Electronics & Tech',
      vendorGrowth: 15,
      recentActivity: [
        { time: '2h ago', action: 'Approved vendor application', vendor: 'TechGifts Studio' },
        { time: '4h ago', action: 'Resolved dispute case #D789', vendor: 'Office Gifts Pro' },
        { time: '1d ago', action: 'Completed performance review', vendor: 'Creative Prints' }
      ]
    },
    {
      id: 'kam2',
      name: 'Raj P.',
      email: 'raj.p@wyshkit.com', 
      phone: '+91-87654-32109',
      assignedVendors: 52,
      efficiency: 78,
      avgApprovalTime: 4.1,
      activeDisputes: 8,
      monthlyTarget: 50,
      performance: 'needs_attention',
      joinDate: '2023-03-20',
      specialization: 'Apparel & Custom',
      vendorGrowth: 8,
      recentActivity: [
        { time: '1h ago', action: 'Escalated dispute to admin', vendor: 'Creative Prints' },
        { time: '3h ago', action: 'Pending vendor approval', vendor: 'PrintWorks Ltd' },
        { time: '6h ago', action: 'Vendor check-in call', vendor: 'Design Hub' }
      ]
    },
    {
      id: 'kam3',
      name: 'Priya K.',
      email: 'priya.k@wyshkit.com',
      phone: '+91-76543-21098',
      assignedVendors: 31,
      efficiency: 98,
      avgApprovalTime: 1.8,
      activeDisputes: 1,
      monthlyTarget: 40,
      performance: 'excellent',
      joinDate: '2023-06-10',
      specialization: 'Corporate & Hampers',
      vendorGrowth: 22,
      recentActivity: [
        { time: '30m ago', action: 'Onboarded new vendor', vendor: 'Elite Hampers' },
        { time: '2h ago', action: 'Performance coaching call', vendor: 'Office Supplies Co' },
        { time: '4h ago', action: 'Approved bulk order discount', vendor: 'GiftCraft Solutions' }
      ]
    },
    {
      id: 'kam4',
      name: 'Amit S.',
      email: 'amit.s@wyshkit.com',
      phone: '+91-65432-10987',
      assignedVendors: 44,
      efficiency: 88,
      avgApprovalTime: 2.8,
      activeDisputes: 4,
      monthlyTarget: 45,
      performance: 'good',
      joinDate: '2023-08-05',
      specialization: 'Printing & Personalization',
      vendorGrowth: 12,
      recentActivity: [
        { time: '1h ago', action: 'Reviewed vendor compliance', vendor: 'Quick Prints' },
        { time: '3h ago', action: 'Dispute resolution meeting', vendor: 'Custom Creations' },
        { time: '5h ago', action: 'New vendor orientation', vendor: 'Festive Gifts' }
      ]
    }
  ];

  const escalatedCases = [
    {
      id: 'esc001',
      kamName: 'Raj P.',
      caseType: 'dispute',
      description: 'High-value corporate order dispute - Logo trademark issue',
      vendor: 'Creative Prints',
      value: 85000,
      timeAgo: '2h ago',
      priority: 'high'
    },
    {
      id: 'esc002',
      kamName: 'Sarah M.',
      caseType: 'vendor_performance',
      description: 'Vendor performance declining - Rating dropped to 3.8',
      vendor: 'TechCrafts Studio',
      value: 125000,
      timeAgo: '6h ago',
      priority: 'medium'
    }
  ];

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'excellent': return 'bg-success/20 text-success';
      case 'good': return 'bg-primary/20 text-primary';
      case 'needs_attention': return 'bg-warning/20 text-warning';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPerformanceIcon = (performance: string) => {
    switch (performance) {
      case 'excellent': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'good': return <TrendingUp className="h-4 w-4 text-primary" />;
      case 'needs_attention': return <AlertTriangle className="h-4 w-4 text-accent" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">KAM Team Management</h1>
          <p className="text-muted-foreground">Manage Key Account Managers and their performance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <UserPlus className="h-4 w-4 mr-1" />
            Add KAM
          </Button>
        </div>
      </div>

      {/* KAM Management Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Team Overview</TabsTrigger>
          <TabsTrigger value="assignments">Vendor Assignments</TabsTrigger>
          <TabsTrigger value="escalations">Escalations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Team Performance Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Total KAMs</span>
                </div>
                <div className="text-2xl font-bold">{kamTeam?.length}</div>
                <p className="text-xs text-muted-foreground">Active team members</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="h-5 w-5 text-success" />
                  <span className="text-sm font-medium">Avg Efficiency</span>
                </div>
                <div className="text-2xl font-bold">
                  {Math.round(kamTeam?.reduce((acc, kam) => acc + kam.efficiency, 0) / kamTeam?.length)}%
                </div>
                <p className="text-xs text-muted-foreground">Team average</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium">Avg Approval Time</span>
                </div>
                <div className="text-2xl font-bold">
                  {(kamTeam?.reduce((acc, kam) => acc + kam.avgApprovalTime, 0) / kamTeam?.length).toFixed(1)}hrs
                </div>
                <p className="text-xs text-muted-foreground">Average processing</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <span className="text-sm font-medium">Active Disputes</span>
                </div>
                <div className="text-2xl font-bold">
                  {kamTeam?.reduce((acc, kam) => acc + kam.activeDisputes, 0)}
                </div>
                <p className="text-xs text-muted-foreground">Across all KAMs</p>
              </CardContent>
            </Card>
          </div>

          {/* Individual KAM Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {kamTeam?.map((kam) => (
              <Card key={kam.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>{kam.name?.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-foreground">{kam.name}</h3>
                        <p className="text-sm text-muted-foreground">{kam.specialization}</p>
                        <p className="text-xs text-muted-foreground">Joined {kam.joinDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getPerformanceColor(kam.performance)}>
                        {getPerformanceIcon(kam.performance)}
                        <span className="ml-1">{kam.performance?.replace('_', ' ')}</span>
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-lg font-semibold">{kam.assignedVendors}</div>
                      <p className="text-xs text-muted-foreground">Vendors</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-lg font-semibold">{kam.efficiency}%</div>
                      <p className="text-xs text-muted-foreground">Efficiency</p>
                    </div>
                  </div>

                  {/* Key Stats */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Approval Time:</span>
                      <span className="font-medium">{kam.avgApprovalTime}hrs avg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Active Disputes:</span>
                      <span className={`font-medium ${kam.activeDisputes > 5 ? 'text-destructive' : 'text-success'}`}>
                        {kam.activeDisputes}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vendor Growth:</span>
                      <span className="font-medium text-success">+{kam.vendorGrowth}%</span>
                    </div>
                  </div>

                  {/* Progress towards monthly target */}
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Monthly Target Progress</span>
                      <span>{Math.round((kam.assignedVendors / kam.monthlyTarget) * 100)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${Math.min((kam.assignedVendors / kam.monthlyTarget) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="flex-1" onClick={() => setSelectedKAM(kam.id)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{kam.name} - Performance Details</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium mb-2">Contact Information</h4>
                              <div className="text-sm space-y-1">
                                <p>Email: {kam.email}</p>
                                <p>Phone: {kam.phone}</p>
                                <p>Specialization: {kam.specialization}</p>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Performance Metrics</h4>
                              <div className="text-sm space-y-1">
                                <p>Efficiency: {kam.efficiency}%</p>
                                <p>Avg Approval: {kam.avgApprovalTime}hrs</p>
                                <p>Growth Rate: +{kam.vendorGrowth}%</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-2">Recent Activity</h4>
                            <div className="space-y-2">
                              {kam.recentActivity?.map((activity, index) => (
                                <div key={index} className="flex items-start gap-3 p-2 bg-muted/30 rounded">
                                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium">{activity.action}</p>
                                    <p className="text-sm text-muted-foreground">{activity.vendor}</p>
                                  </div>
                                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4 mr-1" />
                      Manage
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          {/* Workload Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Vendor Assignment Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {kamTeam?.map((kam) => (
                  <div key={kam.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">{kam.name?.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{kam.name}</h4>
                        <p className="text-sm text-muted-foreground">{kam.specialization}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-medium">{kam.assignedVendors} vendors</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.round((kam.assignedVendors / kam.monthlyTarget) * 100)}% capacity
                        </div>
                      </div>
                      <div className="w-24">
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              kam.assignedVendors > kam.monthlyTarget ? 'bg-destructive' : 
                              kam.assignedVendors > kam.monthlyTarget * 0.8 ? 'bg-accent' : 'bg-success'
                            }`}
                            style={{ width: `${Math.min((kam.assignedVendors / kam.monthlyTarget) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Reassign
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assignment Actions */}
          <div className="flex gap-4">
            <Button variant="outline">
              Auto-Balance Workload
            </Button>
            <Button variant="outline">
              Bulk Reassign
            </Button>
            <Button variant="outline">
              Export Assignment Report
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="escalations" className="space-y-4">
          {/* Escalated Cases */}
          <Card>
            <CardHeader>
              <CardTitle>Cases Escalated to Admin</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {escalatedCases?.map((case_) => (
                  <div key={case_.id} className="flex items-start justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">Case #{case_.id}</h4>
                        <Badge variant={case_.priority === 'high' ? 'destructive' : 'secondary'}>
                          {case_.priority} priority
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{case_.description}</p>
                      <div className="text-sm">
                        <span className="text-muted-foreground">From: </span>
                        <span className="font-medium">{case_.kamName}</span>
                        <span className="text-muted-foreground"> • Vendor: </span>
                        <span className="font-medium">{case_.vendor}</span>
                        <span className="text-muted-foreground"> • Value: </span>
                        <span className="font-medium">₹{(case_.value || 0).toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{case_.timeAgo}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                      <Button size="sm">
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Escalation Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">{escalatedCases?.length}</div>
                  <p className="text-sm text-muted-foreground">Pending Review</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">12</div>
                  <p className="text-sm text-muted-foreground">Resolved This Month</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">2.5</div>
                  <p className="text-sm text-muted-foreground">Avg Days to Resolve</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminKAMManagement;