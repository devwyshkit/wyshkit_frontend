import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Gift, Target, TrendingUp, DollarSign } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface VendorRewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Campaign {
  id: string;
  name: string;
  type: 'cashback' | 'discount' | 'freebie';
  status: 'active' | 'paused' | 'scheduled';
  budget: number;
  spent: number;
  orders: number;
  roi: number;
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Diwali Cashback 2024',
    type: 'cashback',
    status: 'active',
    budget: 50000,
    spent: 23400,
    orders: 156,
    roi: 2.3
  },
  {
    id: '2',
    name: 'New Customer Discount',
    type: 'discount',
    status: 'active',
    budget: 25000,
    spent: 12800,
    orders: 89,
    roi: 1.8
  }
];

export const VendorRewardsModal: React.FC<VendorRewardsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('campaigns');
  const [campaignName, setCampaignName] = useState('');
  const [campaignType, setCampaignType] = useState<'cashback' | 'discount' | 'freebie'>('cashback');
  const [budget, setBudget] = useState([10000]);
  const [cashbackPercent, setCashbackPercent] = useState([5]);
  const [minOrderValue, setMinOrderValue] = useState([1000]);
  const [isActive, setIsActive] = useState(true);
  const [description, setDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('all');
  const { toast } = useToast();

  const handleCreateCampaign = () => {
    if (!campaignName?.trim()) {
      toast({
        title: "Campaign Name Required",
        description: "Please enter a campaign name",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Campaign Created",
      description: `${campaignName} campaign has been created successfully`,
    });

    // Reset form
    setCampaignName('');
    setDescription('');
    setBudget([10000]);
    setCashbackPercent([5]);
    setMinOrderValue([1000]);
    setActiveTab('campaigns');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'paused': return 'secondary';
      case 'scheduled': return 'outline';
      default: return 'secondary';
    }
  };

  const getCampaignIcon = (type: string) => {
    switch (type) {
      case 'cashback': return <DollarSign className="h-4 w-4" />;
      case 'discount': return <Target className="h-4 w-4" />;
      case 'freebie': return <Gift className="h-4 w-4" />;
      default: return <Gift className="h-4 w-4" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Vendor Rewards & Promotions</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="campaigns">Active Campaigns</TabsTrigger>
            <TabsTrigger value="create">Create Campaign</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="campaigns" className="space-y-4">
            <div className="grid gap-4">
              {mockCampaigns?.map(campaign => (
                <Card key={campaign.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        {getCampaignIcon(campaign.type)}
                        <div>
                          <h4 className="font-semibold">{campaign.name}</h4>
                          <p className="text-sm text-muted-foreground capitalize">{campaign.type} Campaign</p>
                        </div>
                      </div>
                      <Badge variant={getStatusColor(campaign.status) as any}>
                        {campaign.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm font-medium">Budget</p>
                        <p className="text-lg font-semibold">₹{(campaign.budget / 100)?.toLocaleString() || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Spent</p>
                        <p className="text-lg font-semibold">₹{(campaign.spent / 100)?.toLocaleString() || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Orders</p>
                        <p className="text-lg font-semibold">{campaign.orders?.toLocaleString() || 0}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">ROI</p>
                        <p className="text-lg font-semibold text-success">{campaign.roi}x</p>
                      </div>
                    </div>

                    <div className="mt-4 bg-muted rounded-lg p-2">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Budget Utilization</span>
                        <span>{Math.round((campaign.spent / campaign.budget) * 100)}%</span>
                      </div>
                      <div className="w-full bg-background rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end mt-4 space-x-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Pause</Button>
                      <Button variant="outline" size="sm">View Report</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="create" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Create New Campaign</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="campaign-name">Campaign Name</Label>
                      <Input
                        id="campaign-name"
                        placeholder="e.g., Holiday Cashback 2024"
                        value={campaignName}
                        onChange={(e) => setCampaignName(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="campaign-type">Campaign Type</Label>
                      <Select value={campaignType} onValueChange={setCampaignType as any}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cashback">Cashback</SelectItem>
                          <SelectItem value="discount">Discount</SelectItem>
                          <SelectItem value="freebie">Free Gift</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="target-audience">Target Audience</Label>
                      <Select value={targetAudience} onValueChange={setTargetAudience}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Customers</SelectItem>
                          <SelectItem value="new">New Customers</SelectItem>
                          <SelectItem value="returning">Returning Customers</SelectItem>
                          <SelectItem value="vip">VIP Customers</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>Campaign Budget: ₹{(budget[0] / 100)?.toLocaleString() || 0}</Label>
                      <Slider
                        value={budget}
                        onValueChange={setBudget}
                        max={200000}
                        min={5000}
                        step={1000}
                        className="mt-2"
                      />
                    </div>

                    {campaignType === 'cashback' && (
                      <div>
                        <Label>Cashback Percentage: {cashbackPercent[0]}%</Label>
                        <Slider
                          value={cashbackPercent}
                          onValueChange={setCashbackPercent}
                          max={25}
                          min={1}
                          step={1}
                          className="mt-2"
                        />
                      </div>
                    )}

                    <div>
                      <Label>Minimum Order Value: ₹{(minOrderValue[0] / 100)?.toLocaleString() || 0}</Label>
                      <Slider
                        value={minOrderValue}
                        onValueChange={setMinOrderValue}
                        max={10000}
                        min={500}
                        step={100}
                        className="mt-2"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="active-status"
                        checked={isActive}
                        onCheckedChange={setIsActive}
                      />
                      <Label htmlFor="active-status">Activate Immediately</Label>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Campaign Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your campaign objectives and terms..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setActiveTab('campaigns')}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateCampaign}>
                    Create Campaign
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-8 w-8 text-success" />
                    <div>
                      <p className="text-sm font-medium">Total Spent</p>
                      <p className="text-2xl font-bold">₹36,200</p>
                      <p className="text-xs text-success">+12% this month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Target className="h-8 w-8 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Orders Generated</p>
                      <p className="text-2xl font-bold">245</p>
                      <p className="text-xs text-success">+8% this month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-8 w-8 text-secondary" />
                    <div>
                      <p className="text-sm font-medium">Average ROI</p>
                      <p className="text-2xl font-bold">2.1x</p>
                      <p className="text-xs text-success">+0.3x this month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCampaigns?.map(campaign => (
                    <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getCampaignIcon(campaign.type)}
                        <div>
                          <h4 className="font-medium">{campaign.name}</h4>
                          <p className="text-sm text-muted-foreground">{campaign.orders} orders • ROI: {campaign.roi}x</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{(campaign.spent / 100)?.toLocaleString() || 0}</p>
                        <p className="text-sm text-muted-foreground">of ₹{(campaign.budget / 100)?.toLocaleString() || 0}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};