import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  XCircle,
  MessageSquare,
  FileText,
  User,
  Calendar,
  DollarSign,
  Eye
} from 'lucide-react';

const DisputeEscalations = () => {
  const { toast } = useToast();
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');

  const escalatedDisputes = [
    {
      id: 'D892',
      orderValue: 85000,
      customer: 'Fortune Corp',
      vendor: 'Elite Gifts',
      kamName: 'Sarah M.',
      issueType: 'Product Quality',
      priority: 'high',
      escalatedAt: '4h ago',
      description: 'Logo trademark concern on premium corporate hampers',
      kamRecommendation: 'Customer used competitor logo by mistake. Vendor produced correctly per file. Customer wants full refund + remake.',
      evidence: [
        'Original logo file (competitor\'s)',
        'Vendor confirmation email', 
        'Customer approval response',
        'Delivered product photos'
      ],
      timeline: [
        { time: 'Day 1', event: 'Order placed with logo file', type: 'order' },
        { time: 'Day 3', event: 'Vendor requested confirmation', type: 'communication' },
        { time: 'Day 3', event: 'Customer confirmed "looks good"', type: 'approval' },
        { time: 'Day 8', event: 'Products delivered', type: 'delivery' },
        { time: 'Day 9', event: 'Customer complaint received', type: 'dispute' },
        { time: 'Today', event: 'KAM escalated to Admin', type: 'escalation' }
      ],
      financialImpact: {
        orderValue: 85000,
        vendorCost: 52000,
        remakeCost: 52000,
        customerLTV: 500000
      }
    },
    {
      id: 'D856',
      orderValue: 45000,
      customer: 'TechStart Inc',
      vendor: 'Custom Creations',
      kamName: 'Raj P.',
      issueType: 'Delivery Delay',
      priority: 'medium',
      escalatedAt: '1d ago',
      description: 'Wedding favors delayed by 5 days, event already occurred',
      kamRecommendation: 'Vendor had production issues. Event passed. Customer extremely upset. Suggest full refund + compensation.',
      evidence: [
        'Wedding invitation (date proof)',
        'Vendor production delay notification',
        'Customer complaint emails',
        'Alternative vendor quotes'
      ],
      timeline: [
        { time: '2 weeks ago', event: 'Order placed for wedding', type: 'order' },
        { time: '1 week ago', event: 'Vendor notified production delay', type: 'issue' },
        { time: '3 days ago', event: 'Wedding date passed', type: 'event' },
        { time: '2 days ago', event: 'Products finally delivered', type: 'delivery' },
        { time: 'Yesterday', event: 'KAM escalated case', type: 'escalation' }
      ],
      financialImpact: {
        orderValue: 45000,
        vendorCost: 28000,
        refundRequested: 45000,
        customerLTV: 150000
      }
    },
    {
      id: 'D834',
      orderValue: 125000,
      customer: 'Global Corp',
      vendor: 'Premium Hampers',
      kamName: 'Priya K.',
      issueType: 'Billing Dispute',
      priority: 'high',
      escalatedAt: '6h ago',
      description: 'Corporate client claims overcharging on bulk order',
      kamRecommendation: 'Pricing was correct per agreement. Customer expected additional bulk discount not in contract.',
      evidence: [
        'Signed contract with pricing',
        'Email negotiations',
        'Invoice breakdown',
        'Industry pricing comparison'
      ],
      timeline: [
        { time: '1 month ago', event: 'Initial pricing discussion', type: 'negotiation' },
        { time: '3 weeks ago', event: 'Contract signed', type: 'agreement' },
        { time: '1 week ago', event: 'Order delivered', type: 'delivery' },
        { time: '3 days ago', event: 'Invoice sent', type: 'billing' },
        { time: 'Today', event: 'Billing dispute raised', type: 'dispute' }
      ],
      financialImpact: {
        orderValue: 125000,
        disputedAmount: 25000,
        vendorProfit: 47000,
        customerLTV: 800000
      }
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive/20 text-destructive';
      case 'medium': return 'bg-accent/20 text-accent';
      case 'low': return 'bg-warning/20 text-warning';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'order': return Clock;
      case 'communication': return MessageSquare;
      case 'approval': return CheckCircle;
      case 'delivery': return CheckCircle;
      case 'dispute': return AlertTriangle;
      case 'escalation': return AlertTriangle;
      case 'issue': return XCircle;
      case 'event': return Calendar;
      case 'negotiation': return MessageSquare;
      case 'agreement': return FileText;
      case 'billing': return DollarSign;
      default: return Clock;
    }
  };

  const handleOverrideDecision = (disputeId: string, decision: 'approve' | 'reject') => {
    toast({
      title: `Dispute ${decision === 'approve' ? 'Approved' : 'Rejected'}`,
      description: `Case #${disputeId} has been ${decision === 'approve' ? 'approved' : 'rejected'} by admin override.`,
    });
    setSelectedDispute(null);
    setResolutionNote('');
  };

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground">Dispute Escalations</h1>
        <p className="text-muted-foreground">Review and override KAM dispute decisions</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Active Escalations</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold">₹2.55L</p>
                <p className="text-sm text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent" />
              <div>
                <p className="text-2xl font-bold">6.2h</p>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold">89%</p>
                <p className="text-sm text-muted-foreground">Resolution Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Escalated Cases */}
      <Card>
        <CardHeader>
          <CardTitle>Escalated Cases Requiring Review</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {escalatedDisputes?.map((dispute) => (
            <div key={dispute.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">Case #{dispute.id}</h3>
                    <Badge className={getPriorityColor(dispute.priority)}>
                      {dispute.priority} priority
                    </Badge>
                    <Badge variant="outline">₹{(dispute.orderValue / 1000).toFixed(0)}K</Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2">{dispute.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Customer: {dispute.customer}</span>
                    <span>Vendor: {dispute.vendor}</span>
                    <span>KAM: {dispute.kamName}</span>
                    <span>{dispute.escalatedAt}</span>
                  </div>
                </div>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      Review Case
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Dispute Case #{dispute.id} - Admin Review</DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="overview" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="timeline">Timeline</TabsTrigger>
                        <TabsTrigger value="evidence">Evidence</TabsTrigger>
                        <TabsTrigger value="resolution">Resolution</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="overview" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <Card>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">Case Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Issue Type:</span>
                                <span>{dispute.issueType}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Order Value:</span>
                                <span>₹{(dispute.orderValue || 0).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Escalated:</span>
                                <span>{dispute.escalatedAt}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Priority:</span>
                                <Badge className={getPriorityColor(dispute.priority)}>
                                  {dispute.priority}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                          
                          <Card>
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">Financial Impact</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Order Value:</span>
                                <span>₹{(dispute.financialImpact?.orderValue || 0).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Vendor Cost:</span>
                                <span>₹{(dispute.financialImpact?.vendorCost || 0).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Customer LTV:</span>
                                <span>₹{(dispute.financialImpact?.customerLTV || 0).toLocaleString()}</span>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                        
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base">KAM Recommendation</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-start gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>{dispute.kamName?.slice(0, 2)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <p className="font-medium text-sm">{dispute.kamName}</p>
                                <p className="text-sm text-muted-foreground">{dispute.kamRecommendation}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                      
                      <TabsContent value="timeline" className="space-y-4">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Case Timeline</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {dispute.timeline?.map((event, index) => {
                                const IconComponent = getTimelineIcon(event.type);
                                return (
                                  <div key={index} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                                      <IconComponent className="h-4 w-4" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm font-medium">{event.event}</p>
                                      <p className="text-xs text-muted-foreground">{event.time}</p>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                      
                      <TabsContent value="evidence" className="space-y-4">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Supporting Evidence</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {dispute.evidence?.map((item, index) => (
                                <div key={index} className="flex items-center gap-2 p-2 border rounded">
                                  <FileText className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm">{item}</span>
                                  <Button size="sm" variant="ghost" className="ml-auto">
                                    View
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                      
                      <TabsContent value="resolution" className="space-y-4">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Admin Decision</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <label className="text-sm font-medium">Resolution Notes</label>
                              <Textarea
                                placeholder="Enter your decision reasoning and any additional notes..."
                                value={resolutionNote}
                                onChange={(e) => setResolutionNote(e.target.value)}
                                className="mt-1"
                                rows={4}
                              />
                            </div>
                            
                            <div className="flex gap-3">
                              <Button 
                                onClick={() => handleOverrideDecision(dispute.id, 'approve')}
                                className="flex-1"
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve KAM Recommendation
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => handleOverrideDecision(dispute.id, 'reject')}
                                className="flex-1"
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Override Decision
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Resolution Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Resolution Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-3 border rounded-lg">
              <h4 className="font-medium mb-2">High-Value Customers (₹5L+ LTV)</h4>
              <p className="text-muted-foreground">Prioritize retention. Consider partial refunds + goodwill gestures.</p>
            </div>
            <div className="p-3 border rounded-lg">
              <h4 className="font-medium mb-2">Vendor Fault Cases</h4>
              <p className="text-muted-foreground">Full customer protection. Vendor bears costs + potential penalties.</p>
            </div>
            <div className="p-3 border rounded-lg">
              <h4 className="font-medium mb-2">Shared Responsibility</h4>
              <p className="text-muted-foreground">Split costs fairly. Focus on maintaining all relationships.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DisputeEscalations;