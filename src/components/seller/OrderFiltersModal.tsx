import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CalendarIcon, Filter, X, Search, DollarSign, User, Package } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface OrderFilters {
  dateRange: {
    from: Date | null;
    to: Date | null;
  };
  statuses: string[];
  customerSearch: string;
  amountRange: {
    min: number | null;
    max: number | null;
  };
  productCategories: string[];
  customizationRequired: boolean | null;
}

interface OrderFiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: OrderFilters;
  onFiltersChange: (filters: OrderFilters) => void;
  onApplyFilters: () => void;
  onResetFilters: () => void;
}

const OrderFiltersModal = ({
  isOpen,
  onClose,
  filters,
  onFiltersChange,
  onApplyFilters,
  onResetFilters
}: OrderFiltersModalProps) => {
  const [localFilters, setLocalFilters] = useState<OrderFilters>(filters);

  const orderStatuses = [
    { id: "new", label: "New Orders", color: "bg-info/10 text-info" },
    { id: "preview-needed", label: "Preview Needed", color: "bg-warning/10 text-warning" },
    { id: "in-progress", label: "In Progress", color: "bg-secondary/20 text-secondary" },
    { id: "completed", label: "Completed", color: "bg-success/10 text-success" },
    { id: "cancelled", label: "Cancelled", color: "bg-destructive/10 text-destructive" }
  ];

  const productCategories = [
    "Corporate Gifts", "Birthday Gifts", "Wedding Returns", "Festival Hampers",
    "Custom Printing", "Electronics", "Home & Decor", "Stationery"
  ];

  const handleStatusToggle = (statusId: string) => {
    const currentStatuses = localFilters.statuses;
    const newStatuses = currentStatuses.includes(statusId)
      ? currentStatuses?.filter(s => s !== statusId)
      : [...currentStatuses, statusId];
    
    setLocalFilters(prev => ({
      ...prev,
      statuses: newStatuses
    }));
  };

  const handleCategoryToggle = (category: string) => {
    const currentCategories = localFilters.productCategories;
    const newCategories = currentCategories.includes(category)
      ? currentCategories?.filter(c => c !== category)
      : [...currentCategories, category];
    
    setLocalFilters(prev => ({
      ...prev,
      productCategories: newCategories
    }));
  };

  const handleDateChange = (field: 'from' | 'to', date: Date | undefined) => {
    setLocalFilters(prev => ({
      ...prev,
      dateRange: {
        ...prev.dateRange,
        [field]: date || null
      }
    }));
  };

  const handleAmountChange = (field: 'min' | 'max', value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    setLocalFilters(prev => ({
      ...prev,
      amountRange: {
        ...prev.amountRange,
        [field]: numValue
      }
    }));
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onApplyFilters();
    onClose();
  };

  const handleReset = () => {
    const resetFilters: OrderFilters = {
      dateRange: { from: null, to: null },
      statuses: [],
      customerSearch: '',
      amountRange: { min: null, max: null },
      productCategories: [],
      customizationRequired: null
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
    onResetFilters();
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (localFilters.dateRange.from || localFilters.dateRange.to) count++;
    if (localFilters.statuses?.length > 0) count++;
    if (localFilters.customerSearch) count++;
    if (localFilters.amountRange.min !== null || localFilters.amountRange.max !== null) count++;
    if (localFilters.productCategories?.length > 0) count++;
    if (localFilters.customizationRequired !== null) count++;
    return count;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Advanced Filters
            </DialogTitle>
            {getActiveFiltersCount() > 0 && (
              <Badge className="bg-primary text-primary-foreground">
                {getActiveFiltersCount()} active
              </Badge>
            )}
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Date Range Filter */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                Order Date Range
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>From Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !localFilters.dateRange.from && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {localFilters.dateRange.from ? format(localFilters.dateRange.from, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={localFilters.dateRange.from || undefined}
                        onSelect={(date) => handleDateChange('from', date)}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div className="space-y-2">
                  <Label>To Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !localFilters.dateRange.to && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {localFilters.dateRange.to ? format(localFilters.dateRange.to, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={localFilters.dateRange.to || undefined}
                        onSelect={(date) => handleDateChange('to', date)}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Status Filter */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Package className="h-4 w-4" />
                Order Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {orderStatuses?.map(status => (
                  <div key={status.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={status.id}
                      checked={localFilters.statuses.includes(status.id)}
                      onCheckedChange={() => handleStatusToggle(status.id)}
                    />
                    <Label htmlFor={status.id} className="flex items-center gap-2 cursor-pointer">
                      <Badge className={`${status.color} text-xs`}>{status.label}</Badge>
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Search */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <User className="h-4 w-4" />
                Customer Search
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by customer name, email, or phone..."
                  value={localFilters.customerSearch}
                  onChange={(e) => setLocalFilters(prev => ({
                    ...prev,
                    customerSearch: e.target.value
                  }))}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Amount Range Filter */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Order Amount Range
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Minimum Amount (₹)</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={localFilters.amountRange.min || ''}
                    onChange={(e) => handleAmountChange('min', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Maximum Amount (₹)</Label>
                  <Input
                    type="number"
                    placeholder="No limit"
                    value={localFilters.amountRange.max || ''}
                    onChange={(e) => handleAmountChange('max', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Categories */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Product Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {productCategories?.map(category => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={category}
                      checked={localFilters.productCategories.includes(category)}
                      onCheckedChange={() => handleCategoryToggle(category)}
                    />
                    <Label htmlFor={category} className="text-sm cursor-pointer">
                      {category}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customization Filter */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Customization Required</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="custom-yes"
                    checked={localFilters.customizationRequired === true}
                    onCheckedChange={(checked) => 
                      setLocalFilters(prev => ({
                        ...prev,
                        customizationRequired: checked ? true : null
                      }))
                    }
                  />
                  <Label htmlFor="custom-yes" className="cursor-pointer">
                    Orders with customization
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="custom-no"
                    checked={localFilters.customizationRequired === false}
                    onCheckedChange={(checked) => 
                      setLocalFilters(prev => ({
                        ...prev,
                        customizationRequired: checked ? false : null
                      }))
                    }
                  />
                  <Label htmlFor="custom-no" className="cursor-pointer">
                    Standard orders only
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-6 border-t">
          <Button variant="outline" onClick={handleReset}>
            <X className="h-4 w-4 mr-2" />
            Reset All
          </Button>
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleApply} className="flex-1">
            Apply Filters ({getActiveFiltersCount()})
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { OrderFiltersModal };