import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  Settings, 
  DollarSign, 
  Package, 
  ToggleLeft,
  Save,
  History,
  AlertCircle
} from 'lucide-react';

const PlatformConfig = () => {
  const { toast } = useToast();
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  // Configuration state
  const [config, setConfig] = useState({
    commission: {
      standard: 18,
      electronics: 15,
      customApparel: 20,
      hampers: 22
    },
    moq: {
      defaultBranding: 25,
      defaultHampers: 10,
      customDesign: 15
    },
    features: {
      autoApproval: false,
      bulkOrders: true,
      previewSystem: true,
      realTimeTracking: true
    },
    payments: {
      payoutFrequency: 'weekly',
      minimumPayout: 1000,
      processingFee: 39
    }
  });

  const handleConfigChange = (section: string, field: string, value: any) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
    setUnsavedChanges(true);
  };

  const handleSaveChanges = () => {
    // Mock API call
    setTimeout(() => {
      toast({
        title: "Configuration Updated",
        description: "Platform settings have been saved successfully.",
      });
      setUnsavedChanges(false);
    }, 1000);
  };

  const recentChanges = [
    { time: '2h ago', change: 'Commission rate updated', user: 'Admin', value: '18% → 19%' },
    { time: '1d ago', change: 'MOQ defaults modified', user: 'Admin', value: 'Branding: 20 → 25' },
    { time: '3d ago', change: 'Auto-approval disabled', user: 'Admin', value: 'Security measure' },
    { time: '1w ago', change: 'Processing fee updated', user: 'Admin', value: '₹35 → ₹39' }
  ];

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Platform Configuration</h1>
          <p className="text-muted-foreground">Manage global platform settings and business rules</p>
        </div>
        {unsavedChanges && (
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="bg-accent/20 text-accent">
              <AlertCircle className="h-3 w-3 mr-1" />
              Unsaved changes
            </Badge>
            <Button onClick={handleSaveChanges}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Commission Structure */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Commission Structure
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Standard Commission (%)</Label>
              <div className="mt-2">
                <Slider
                  value={[config.commission.standard]}
                  onValueChange={([value]) => handleConfigChange('commission', 'standard', value)}
                  max={30}
                  min={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>10%</span>
                  <span className="font-medium">{config.commission.standard}%</span>
                  <span>30%</span>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="font-medium">Category-specific Rates</h4>
              
              <div className="flex items-center justify-between">
                <Label className="text-sm">Electronics</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={config.commission.electronics}
                    onChange={(e) => handleConfigChange('commission', 'electronics', Number(e.target.value))}
                    className="w-16 h-8"
                    min="10"
                    max="30"
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm">Custom Apparel</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={config.commission.customApparel}
                    onChange={(e) => handleConfigChange('commission', 'customApparel', Number(e.target.value))}
                    className="w-16 h-8"
                    min="10"
                    max="30"
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm">Premium Hampers</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={config.commission.hampers}
                    onChange={(e) => handleConfigChange('commission', 'hampers', Number(e.target.value))}
                    className="w-16 h-8"
                    min="10"
                    max="30"
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* MOQ Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              MOQ Defaults
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Default Branding MOQ</Label>
              <div className="mt-2">
                <Slider
                  value={[config.moq.defaultBranding]}
                  onValueChange={([value]) => handleConfigChange('moq', 'defaultBranding', value)}
                  max={100}
                  min={5}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>5 pieces</span>
                  <span className="font-medium">{config.moq.defaultBranding} pieces</span>
                  <span>100 pieces</span>
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium">Default Hampers MOQ</Label>
              <div className="mt-2">
                <Slider
                  value={[config.moq.defaultHampers]}
                  onValueChange={([value]) => handleConfigChange('moq', 'defaultHampers', value)}
                  max={50}
                  min={5}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>5 pieces</span>
                  <span className="font-medium">{config.moq.defaultHampers} pieces</span>
                  <span>50 pieces</span>
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium">Custom Design MOQ</Label>
              <div className="mt-2">
                <Slider
                  value={[config.moq.customDesign]}
                  onValueChange={([value]) => handleConfigChange('moq', 'customDesign', value)}
                  max={75}
                  min={5}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>5 pieces</span>
                  <span className="font-medium">{config.moq.customDesign} pieces</span>
                  <span>75 pieces</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Toggles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ToggleLeft className="h-5 w-5" />
              Feature Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Auto Vendor Approval</Label>
                <p className="text-sm text-muted-foreground">Automatically approve verified vendors</p>
              </div>
              <Switch
                checked={config.features.autoApproval}
                onCheckedChange={(checked) => handleConfigChange('features', 'autoApproval', checked)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Bulk Order Support</Label>
                <p className="text-sm text-muted-foreground">Enable bulk ordering functionality</p>
              </div>
              <Switch
                checked={config.features.bulkOrders}
                onCheckedChange={(checked) => handleConfigChange('features', 'bulkOrders', checked)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Preview System</Label>
                <p className="text-sm text-muted-foreground">Require previews for custom orders</p>
              </div>
              <Switch
                checked={config.features.previewSystem}
                onCheckedChange={(checked) => handleConfigChange('features', 'previewSystem', checked)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Real-time Tracking</Label>
                <p className="text-sm text-muted-foreground">Live order and delivery tracking</p>
              </div>
              <Switch
                checked={config.features.realTimeTracking}
                onCheckedChange={(checked) => handleConfigChange('features', 'realTimeTracking', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Payment Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Payout Frequency</Label>
              <select
                value={config.payments.payoutFrequency}
                onChange={(e) => handleConfigChange('payments', 'payoutFrequency', e.target.value)}
                className="w-full h-9 px-3 rounded-md border border-input bg-background text-sm"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div>
              <Label className="text-sm font-medium">Minimum Payout Amount (₹)</Label>
              <Input
                type="number"
                value={config.payments.minimumPayout}
                onChange={(e) => handleConfigChange('payments', 'minimumPayout', Number(e.target.value))}
                className="mt-1"
                min="100"
              />
            </div>

            <div>
              <Label className="text-sm font-medium">Processing Fee (₹)</Label>
              <Input
                type="number"
                value={config.payments.processingFee}
                onChange={(e) => handleConfigChange('payments', 'processingFee', Number(e.target.value))}
                className="mt-1"
                min="0"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Changes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Recent Configuration Changes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentChanges?.map((change, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                <div className="flex-1">
                  <p className="text-sm font-medium">{change.change}</p>
                  <p className="text-sm text-muted-foreground">{change.value}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{change.time}</p>
                  <p className="text-xs font-medium">{change.user}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlatformConfig;