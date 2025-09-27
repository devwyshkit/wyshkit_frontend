import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Download, Edit, Package, DollarSign } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  status: string;
}

interface BulkEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onBulkUpdate: (updates: any) => void;
}

const BulkEditModal = ({ isOpen, onClose, products, onBulkUpdate }: BulkEditModalProps) => {
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [bulkAction, setBulkAction] = useState<'price' | 'stock' | 'status'>('price');
  const [priceIncrease, setPriceIncrease] = useState('');
  const [newStock, setNewStock] = useState('');
  const [priceType, setPriceType] = useState<'percentage' | 'fixed'>('percentage');

  const handleProductSelect = (productId: string, checked: boolean) => {
    const newSelected = new Set(selectedProducts);
    if (checked) {
      newSelected.add(productId);
    } else {
      newSelected.delete(productId);
    }
    setSelectedProducts(newSelected);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedProducts(new Set(products?.map(p => p.id)));
    } else {
      setSelectedProducts(new Set());
    }
  };

  const handleBulkUpdate = () => {
    if (selectedProducts.size === 0) {
      toast({
        title: "No products selected",
        description: "Please select at least one product to update",
        variant: "destructive",
      });
      return;
    }

    const updates = {
      productIds: Array.from(selectedProducts),
      action: bulkAction,
      ...(bulkAction === 'price' && {
        priceChange: {
          type: priceType,
          value: parseFloat(priceIncrease)
        }
      }),
      ...(bulkAction === 'stock' && {
        newStock: parseInt(newStock)
      })
    };

    onBulkUpdate(updates);
    
    toast({
      title: "Bulk update successful!",
      description: `Updated ${selectedProducts.size} products`,
    });
    
    onClose();
    setSelectedProducts(new Set());
    setPriceIncrease('');
    setNewStock('');
  };

  const selectedCount = selectedProducts.size;
  const totalCount = products?.length;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit className="h-5 w-5" />
            Bulk Edit Products
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Selection Summary */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={selectedCount === totalCount}
                    onCheckedChange={handleSelectAll}
                  />
                  <span className="font-medium">
                    {selectedCount} of {totalCount} products selected
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Import CSV
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bulk Action Selection */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                <h4 className="font-medium">Bulk Action</h4>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant={bulkAction === 'price' ? 'default' : 'outline'}
                    className="justify-start h-auto p-4"
                    onClick={() => setBulkAction('price')}
                  >
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-medium">Update Prices</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Increase or decrease prices
                      </p>
                    </div>
                  </Button>
                  
                  <Button
                    variant={bulkAction === 'stock' ? 'default' : 'outline'}
                    className="justify-start h-auto p-4"
                    onClick={() => setBulkAction('stock')}
                  >
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        <span className="font-medium">Update Stock</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Set new stock levels
                      </p>
                    </div>
                  </Button>
                  
                  <Button
                    variant={bulkAction === 'status' ? 'default' : 'outline'}
                    className="justify-start h-auto p-4"
                    onClick={() => setBulkAction('status')}
                  >
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <Badge className="h-4 w-4" />
                        <span className="font-medium">Update Status</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Enable/disable products
                      </p>
                    </div>
                  </Button>
                </div>

                {/* Action-specific inputs */}
                {bulkAction === 'price' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant={priceType === 'percentage' ? 'default' : 'outline'}
                        onClick={() => setPriceType('percentage')}
                      >
                        Percentage Change
                      </Button>
                      <Button
                        variant={priceType === 'fixed' ? 'default' : 'outline'}
                        onClick={() => setPriceType('fixed')}
                      >
                        Fixed Amount
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <Label>
                        {priceType === 'percentage' ? 'Percentage Change' : 'Fixed Amount Change'}
                      </Label>
                      <div className="relative">
                        <Input
                          type="number"
                          placeholder={priceType === 'percentage' ? "15" : "50"}
                          value={priceIncrease}
                          onChange={(e) => setPriceIncrease(e.target.value)}
                          className="pr-12"
                        />
                        <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                          {priceType === 'percentage' ? '%' : '₹'}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {priceType === 'percentage' 
                          ? 'Enter positive number to increase, negative to decrease' 
                          : 'Enter positive amount to increase, negative to decrease'
                        }
                      </p>
                    </div>
                  </div>
                )}

                {bulkAction === 'stock' && (
                  <div className="space-y-2">
                    <Label>New Stock Quantity</Label>
                    <Input
                      type="number"
                      placeholder="50"
                      value={newStock}
                      onChange={(e) => setNewStock(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                      This will set the same stock level for all selected products
                    </p>
                  </div>
                )}

                {bulkAction === 'status' && (
                  <div className="space-y-2">
                    <Label>Product Status</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline">Enable All</Button>
                      <Button variant="outline">Disable All</Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Product Selection List */}
          <div className="space-y-3">
            <h4 className="font-medium">Select Products</h4>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {products?.map((product) => (
                <Card key={product.id} className="border">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={selectedProducts.has(product.id)}
                          onCheckedChange={(checked) => handleProductSelect(product.id, checked as boolean)}
                        />
                        <div>
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {product.category} • Stock: {product.stock}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{product.price}</p>
                        <Badge 
                          className={`text-xs ${
                            product.status === 'active' 
                              ? 'bg-success/10 text-success' 
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {product.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleBulkUpdate} 
              className="flex-1"
              disabled={selectedProducts.size === 0}
            >
              Update {selectedCount} Products
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { BulkEditModal };