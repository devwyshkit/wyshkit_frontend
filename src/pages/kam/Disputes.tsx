import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle,
  Eye,
  MessageSquare,
  Phone,
  Upload,
  ArrowUp,
  FileText,
  Calendar
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
const KAMDisputes = () => {
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');

  const disputes = [
    {
      id: 'D001',
      orderNumber: 'WY001234',
      vendor: 'Creative Prints Studio',
      customer: 'TechCorp Solutions',
      issue: 'Corporate T-Shirts (50 pieces)',
      description: 'Multiple items damaged during delivery',
      amount: 13750,
      priority: 'high',
      status: 'open',
      createdAt: '2h ago',
      photos: 6,
      customerMessage: 'Received hampers for client event tomorrow. Multiple items unusable. Need immediate replacement.',
      vendorResponse: null,
      timeline: [
        { time: '2h ago', event: 'Dispute created by customer', type: 'created' },
        { time: '1.5h ago', event: 'Photos uploaded by customer', type: 'evidence' },
        { time: '30m ago', event: 'Assigned to KAM Sarah', type: 'assigned' }
      ]
    },
    {
      id: 'D002',
      orderNumber: 'WY001189',
      vendor: 'GiftCraft Solutions',
      customer: 'MegaTech Corp',
      issue: 'Premium Hamper (100 pieces)',
      description: 'Wrong logo printed on items',
      amount: 85000,
      priority: 'urgent',
      status: 'escalated',
      createdAt: '4h ago',
      photos: 8,
      customerMessage: 'Customer used competitor logo by mistake. Vendor produced correctly per provided file. Customer now wants full refund + remake.',
      vendorResponse: 'We followed the exact specifications provided. Customer approved the design preview.',
      timeline: [
        { time: '4h ago', event: 'Dispute created by customer', type: 'created' },
        { time: '3h ago', event: 'Vendor response received', type: 'response' },
        { time: '2h ago', event: 'Escalated to Admin', type: 'escalated' },
        { time: '1h ago', event: 'Admin review in progress', type: 'review' }
      ]
    },
    {
      id: 'D003',
      orderNumber: 'WY001156',
      vendor: 'Office Gifts Pro',
      customer: 'StartupHub',
      issue: 'Custom Mugs (25 pieces)',
      description: 'Quality issues with printing',
      amount: 5500,
      priority: 'medium',
      status: 'resolved',
      createdAt: '1 day ago',
      photos: 3,
      customerMessage: 'Printing quality is poor, colors are faded.',
      vendorResponse: 'We apologize for the quality issue. We will remake the order at no cost.',
      resolution: 'Vendor agreed to remake order. Customer satisfied with resolution.',
      timeline: [
        { time: '1 day ago', event: 'Dispute created', type: 'created' },
        { time: '20h ago', event: 'Vendor response received', type: 'response' },
        { time: '18h ago', event: 'Resolution agreed', type: 'resolved' },
        { time: '16h ago', event: 'Case closed', type: 'closed' }
      ]
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-destructive/20 text-destructive';
      case 'high': return 'bg-accent/20 text-accent';
      case 'medium': return 'bg-warning/20 text-warning';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-primary/20 text-primary';
      case 'escalated': return 'bg-secondary/20 text-secondary';
      case 'resolved': return 'bg-success/20 text-success';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'created': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'evidence': return <Upload className="h-4 w-4 text-primary" />;
      case 'assigned': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'response': return <MessageSquare className="h-4 w-4 text-secondary" />;
      case 'escalated': return <ArrowUp className="h-4 w-4 text-accent" />;
      case 'resolved': return <CheckCircle className="h-4 w-4 text-success" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const activeDisputes = disputes?.filter(d => d.status !== 'resolved');
  const resolvedDisputes = disputes?.filter(d => d.status === 'resolved');

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dispute Management</h1>
          <p className="text-muted-foreground">Handle customer and vendor disputes</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="destructive" className="bg-destructive/20 text-destructive">
            {activeDisputes?.filter(d => d.priority === 'urgent').length} urgent
          </Badge>
          <Badge variant="secondary" className="bg-accent/20 text-accent">
            {activeDisputes?.length} active
          </Badge>
        </div>
      </div>

      {/* Dispute Tabs */}
      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active Disputes ({activeDisputes?.length})</TabsTrigger>
          <TabsTrigger value="resolved">Resolved ({resolvedDisputes?.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="space-y-4">
          {activeDisputes?.map((dispute) => (
            <Card key={dispute.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">Dispute #{dispute.id}</h3>
                      <Badge className={getPriorityColor(dispute.priority)}>
                        {dispute.priority}
                      </Badge>
                      <Badge className={getStatusColor(dispute.status)}>
                        {dispute.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Order {dispute.orderNumber} • {dispute.issue}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {dispute.vendor} → {dispute.customer} • ₹{(dispute.amount || 0).toLocaleString()}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">{dispute.createdAt}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-muted/30 rounded-lg">
                  <h4 className="font-medium text-sm mb-2">Issue Description</h4>
                  <p className="text-sm text-muted-foreground">{dispute.description}</p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {dispute.photos} photos
                    </span>
                    {dispute.vendorResponse && (
                      <span className="text-success">Vendor responded</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="flex-1" onClick={() => setSelectedDispute(dispute.id)}>
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Resolve
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Dispute #{dispute.id} - {dispute.issue}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Evidence & Communication */}
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium mb-2">Customer Message</h4>
                              <div className="p-3 bg-primary/10 rounded-lg">
                                <p className="text-sm">{dispute.customerMessage}</p>
                              </div>
                            </div>
                            
                            {dispute.vendorResponse && (
                              <div>
                                <h4 className="font-medium mb-2">Vendor Response</h4>
                                <div className="p-3 bg-success/10 rounded-lg">
                                  <p className="text-sm">{dispute.vendorResponse}</p>
                                </div>
                              </div>
                            )}

                            <div>
                              <h4 className="font-medium mb-2">Evidence Photos ({dispute.photos})</h4>
                              <div className="grid grid-cols-3 gap-2">
                                {Array.from({ length: Math.min(6, dispute.photos) }).map((_, i) => (
                                  <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                                    <FileText className="h-6 w-6 text-muted-foreground" />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Timeline & Actions */}
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium mb-2">Dispute Timeline</h4>
                              <div className="space-y-3">
                                {dispute.timeline?.map((event, index) => (
                                  <div key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 mt-0.5">
                                      {getTimelineIcon(event.type)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-medium">{event.event}</p>
                                      <p className="text-xs text-muted-foreground">{event.time}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Resolution Options</h4>
                              <div className="space-y-2">
                                <Button variant="outline" className="w-full justify-start">
                                  Full Refund (₹{(dispute.amount || 0).toLocaleString()})
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                  Partial Refund + Remake
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                  Store Credit + Bonus
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">Resolution Notes</h4>
                            <Textarea
                              placeholder="Add your resolution notes and decision rationale..."
                              value={resolutionNote}
                              onChange={(e) => setResolutionNote(e.target.value)}
                              rows={3}
                            />
                          </div>
                          
                          <div className="flex justify-end gap-2">
                            <Button variant="outline">
                              <Phone className="h-4 w-4 mr-1" />
                              Call Customer
                            </Button>
                            <Button variant="outline">
                              <ArrowUp className="h-4 w-4 mr-1" />
                              Escalate to Admin
                            </Button>
                            <Button>Process Resolution</Button>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-1" />
                    Call
                  </Button>
                  
                  {dispute.status === 'open' && (
                    <Button variant="outline" size="sm">
                      <ArrowUp className="h-4 w-4 mr-1" />
                      Escalate
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="resolved" className="space-y-4">
          {resolvedDisputes?.map((dispute) => (
            <Card key={dispute.id} className="opacity-75">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">Dispute #{dispute.id}</h3>
                      <Badge className={getStatusColor(dispute.status)}>
                        {dispute.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {dispute.issue} • {dispute.vendor}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">{dispute.createdAt}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="p-3 bg-success/10 rounded-lg">
                  <h4 className="font-medium text-sm mb-1">Resolution</h4>
                  <p className="text-sm text-muted-foreground">{dispute.resolution}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Resolution Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-success">8</div>
              <p className="text-sm text-muted-foreground">Resolved This Month</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">1.2</div>
              <p className="text-sm text-muted-foreground">Avg Days to Resolve</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">95%</div>
              <p className="text-sm text-muted-foreground">Customer Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">2</div>
              <p className="text-sm text-muted-foreground">Escalated to Admin</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KAMDisputes;