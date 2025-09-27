import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, Package, Plus, TrendingDown, Bell } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface LowStockItem {
  id: string;
  name: string;
  currentStock: number;
  lowStockThreshold: number;
  lastOrderDate: string;
  averageSales: number;
  category: string;
  price: number;
}

interface StockManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  lowStockItems: LowStockItem[];
  onRestockUpdate: (updates: any) => void;
}

const StockManagementModal = ({ 
  isOpen, 
  onClose, 
  lowStockItems, 
  onRestockUpdate 
}: StockManagementModalProps) => {
  const [selectedItem, setSelectedItem] = useState<LowStockItem | null>(null);
  const [newStock, setNewStock] = useState(50);
  const [alertThreshold, setAlertThreshold] = useState([10]);
  const [autoReorderEnabled, setAutoReorderEnabled] = useState(false);
  const [autoReorderQuantity, setAutoReorderQuantity] = useState(100);

  const handleQuickRestock = (item: LowStockItem, quantity: number) => {
    const updates = {
      productId: item.id,
      newStock: item.currentStock + quantity,
      restockQuantity: quantity,
      cost: quantity * (item.price * 0.6) // Assuming 60% cost price
    };

    onRestockUpdate(updates);
    
    toast({
      title: "Stock updated successfully!",
      description: `Added ${quantity} units to ${item.name}`,
    });
  };

  const handleCustomRestock = () => {
    if (!selectedItem) return;
    
    const updates = {
      productId: selectedItem.id,
      newStock: selectedItem.currentStock + newStock,
      restockQuantity: newStock,
      alertThreshold: alertThreshold[0],
      autoReorder: autoReorderEnabled,
      autoReorderQuantity: autoReorderEnabled ? autoReorderQuantity : null
    };

    onRestockUpdate(updates);
    
    toast({
      title: "Stock management updated!",
      description: `Updated settings for ${selectedItem.name}`,
    });
    
    setSelectedItem(null);
  };

  const getUrgencyLevel = (item: LowStockItem) => {
    const stockRatio = item.currentStock / item.lowStockThreshold;
    if (stockRatio <= 0.3) return { level: 'critical', color: 'text-destructive', bg: 'bg-destructive/10' };
    if (stockRatio <= 0.7) return { level: 'warning', color: 'text-warning', bg: 'bg-warning/10' };
    return { level: 'low', color: 'text-warning', bg: 'bg-warning/10' };
  };

  const estimatedDaysLeft = (item: LowStockItem) => {
    if (item.averageSales === 0) return "∞";
    return Math.floor(item.currentStock / item.averageSales);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-accent" />
            Stock Management Center
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Card className="border-destructive/20">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <span className="text-lg font-semibold text-destructive">
                    {lowStockItems?.filter(item => getUrgencyLevel(item).level === 'critical').length}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Critical Stock</p>
              </CardContent>
            </Card>
            
            <Card className="border-accent/20">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingDown className="h-5 w-5 text-accent" />
                  <span className="text-lg font-semibold text-accent">
                    {lowStockItems?.filter(item => getUrgencyLevel(item).level === 'warning').length}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Warning Level</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Package className="h-5 w-5 text-primary" />
                  <span className="text-lg font-semibold">{lowStockItems?.length}</span>
                </div>
                <p className="text-sm text-muted-foreground">Total Items</p>
              </CardContent>
            </Card>
          </div>

          {/* Low Stock Items */}
          <div className="space-y-3">
            <h4 className="font-medium">Items Requiring Attention</h4>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {lowStockItems?.map((item) => {
                const urgency = getUrgencyLevel(item);
                const daysLeft = estimatedDaysLeft(item);
                
                return (
                  <Card key={item.id} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h5 className="font-medium">{item.name}</h5>
                            <Badge className={`${urgency.bg} ${urgency.color} text-xs`}>
                              {urgency.level?.toUpperCase()}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Current Stock</p>
                              <p className="font-medium">{item.currentStock} units</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Alert Level</p>
                              <p className="font-medium">{item.lowStockThreshold} units</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Days Left</p>
                              <p className="font-medium">{daysLeft} days</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Avg Sales/Day</p>
                              <p className="font-medium">{item.averageSales} units</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2 ml-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuickRestock(item, 25)}
                          >
                            +25
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuickRestock(item, 50)}
                          >
                            +50
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => setSelectedItem(item)}
                          >
                            <Plus className="h-4 w-4 mr-1" />
                            Manage
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Custom Restock Modal */}
          {selectedItem && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Manage Stock - {selectedItem.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Add Stock Quantity</Label>
                    <Input
                      type="number"
                      value={newStock}
                      onChange={(e) => setNewStock(parseInt(e.target.value) || 0)}
                      placeholder="50"
                    />
                    <p className="text-xs text-muted-foreground">
                      New total: {selectedItem.currentStock + newStock} units
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Low Stock Alert Threshold</Label>
                    <div className="px-3">
                      <Slider
                        value={alertThreshold}
                        onValueChange={setAlertThreshold}
                        max={100}
                        min={1}
                        step={1}
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-1">
                        <span>1</span>
                        <span className="font-medium">{alertThreshold[0]} units</span>
                        <span>100</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-Reorder</p>
                      <p className="text-sm text-muted-foreground">
                        Automatically suggest reorders when stock hits threshold
                      </p>
                    </div>
                    <Switch
                      checked={autoReorderEnabled}
                      onCheckedChange={setAutoReorderEnabled}
                    />
                  </div>
                  
                  {autoReorderEnabled && (
                    <div className="space-y-2 pl-4 border-l-2 border-muted">
                      <Label>Auto-Reorder Quantity</Label>
                      <Input
                        type="number"
                        value={autoReorderQuantity}
                        onChange={(e) => setAutoReorderQuantity(parseInt(e.target.value) || 0)}
                        placeholder="100"
                      />
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Bell className="h-4 w-4" />
                        <span>You'll get notified to reorder {autoReorderQuantity} units</span>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setSelectedItem(null)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCustomRestock}>
                    Update Stock & Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { StockManagementModal };