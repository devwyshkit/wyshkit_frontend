import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { 
  Filter, 
  X, 
  ChevronDown, 
  ChevronUp,
  Star,
  Clock,
  Truck,
  MapPin,
  Tag,
  SlidersHorizontal
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Advanced Filters Component - E-commerce Standard
// Following Amazon/Myntra filtering patterns with mobile-first design

interface FilterOption {
  id: string;
  label: string;
  value: any;
  count?: number;
  icon?: React.ComponentType<any>;
}

interface FilterGroup {
  id: string;
  title: string;
  type: 'checkbox' | 'radio' | 'slider' | 'select' | 'range';
  options?: FilterOption[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  icon?: React.ComponentType<any>;
}

interface AdvancedFiltersProps {
  filters: FilterGroup[];
  activeFilters: Record<string, any>;
  onFilterChange: (filterId: string, value: any) => void;
  onClearAll: () => void;
  onApply: () => void;
  className?: string;
  variant?: 'modal' | 'sidebar' | 'inline';
  showCount?: boolean;
  maxHeight?: string;
}

export const AdvancedFilters = ({
  filters,
  activeFilters,
  onFilterChange,
  onClearAll,
  onApply,
  className,
  variant = 'modal',
  showCount = true,
  maxHeight = '80vh'
}: AdvancedFiltersProps) => {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [localFilters, setLocalFilters] = useState<Record<string, any>>(activeFilters);
  const isMobile = useIsMobile();

  const toggleGroup = (groupId: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupId)) {
      newExpanded.delete(groupId);
    } else {
      newExpanded.add(groupId);
    }
    setExpandedGroups(newExpanded);
  };

  const handleFilterChange = (filterId: string, value: any) => {
    setLocalFilters(prev => ({
      ...prev,
      [filterId]: value
    }));
    onFilterChange(filterId, value);
  };

  const handleApply = () => {
    onApply();
  };

  const handleClearAll = () => {
    setLocalFilters({});
    onClearAll();
  };

  const getActiveFilterCount = () => {
    return Object.values(localFilters).filter(value => 
      value !== undefined && value !== null && 
      (Array.isArray(value) ? value?.length > 0 : true)
    ).length;
  };

  const renderFilterGroup = (group: FilterGroup) => {
    const isExpanded = expandedGroups.has(group.id);
    const Icon = group.icon;

    return (
      <Card key={group.id} className="border-border/50">
        <CardHeader 
          className="pb-3 cursor-pointer"
          onClick={() => toggleGroup(group.id)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
              <CardTitle className="text-sm font-medium">{group.title}</CardTitle>
              {showCount && group.options && (
                <Badge variant="secondary" className="text-xs">
                  {group.options?.length}
                </Badge>
              )}
            </div>
            {isMobile && (
              isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
            )}
          </div>
        </CardHeader>
        
        {(isExpanded || !isMobile) && (
          <CardContent className="pt-0">
            {renderFilterContent(group)}
          </CardContent>
        )}
      </Card>
    );
  };

  const renderFilterContent = (group: FilterGroup) => {
    const currentValue = localFilters[group.id];

    switch (group.type) {
      case 'checkbox':
        return (
          <div className="space-y-3">
            {group.options?.map((option) => {
              const OptionIcon = option.icon;
              const isChecked = Array.isArray(currentValue) 
                ? currentValue.includes(option.value)
                : currentValue === option.value;

              return (
                <div key={option.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={`${group.id}-${option.id}`}
                    checked={isChecked}
                    onCheckedChange={(checked) => {
                      if (Array.isArray(currentValue)) {
                        const newValue = checked
                          ? [...currentValue, option.value]
                          : currentValue?.filter((v: any) => v !== option.value);
                        handleFilterChange(group.id, newValue);
                      } else {
                        handleFilterChange(group.id, checked ? option.value : undefined);
                      }
                    }}
                  />
                  <Label 
                    htmlFor={`${group.id}-${option.id}`}
                    className="flex-1 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      {OptionIcon && <OptionIcon className="h-4 w-4 text-muted-foreground" />}
                      <span className="text-sm">{option.label}</span>
                    </div>
                    {option.count && (
                      <Badge variant="outline" className="text-xs">
                        {option.count.toLocaleString()}
                      </Badge>
                    )}
                  </Label>
                </div>
              );
            })}
          </div>
        );

      case 'radio':
        return (
          <RadioGroup
            value={currentValue}
            onValueChange={(value) => handleFilterChange(group.id, value)}
          >
            {group.options?.map((option) => {
              const OptionIcon = option.icon;
              return (
                <div key={option.id} className="flex items-center space-x-3">
                  <RadioGroupItem value={option.value} id={`${group.id}-${option.id}`} />
                  <Label 
                    htmlFor={`${group.id}-${option.id}`}
                    className="flex-1 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      {OptionIcon && <OptionIcon className="h-4 w-4 text-muted-foreground" />}
                      <span className="text-sm">{option.label}</span>
                    </div>
                    {option.count && (
                      <Badge variant="outline" className="text-xs">
                        {option.count.toLocaleString()}
                      </Badge>
                    )}
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        );

      case 'slider':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span>{group.min}{group.unit}</span>
              <span className="font-medium">
                {Array.isArray(currentValue) ? currentValue[0] : currentValue || group.min}
                {group.unit}
              </span>
              <span>{group.max}{group.unit}</span>
            </div>
            <Slider
              value={Array.isArray(currentValue) ? currentValue : [currentValue || group.min]}
              onValueChange={(value) => handleFilterChange(group.id, value)}
              min={group.min}
              max={group.max}
              step={group.step}
              className="w-full"
            />
          </div>
        );

      case 'select':
        return (
          <Select
            value={currentValue}
            onValueChange={(value) => handleFilterChange(group.id, value)}
          >
            <SelectTrigger>
              <SelectValue placeholder={`Select ${group.title?.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {group.options?.map((option) => (
                <SelectItem key={option.id} value={option.value}>
                  <div className="flex items-center justify-between w-full">
                    <span>{option.label}</span>
                    {option.count && (
                      <Badge variant="outline" className="ml-2 text-xs">
                        {option.count}
                      </Badge>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'range':
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor={`${group.id}-min`} className="text-xs text-muted-foreground">
                  Min {group.unit}
                </Label>
                <Input
                  id={`${group.id}-min`}
                  type="number"
                  placeholder={group.min?.toString()}
                  value={Array.isArray(currentValue) ? currentValue[0] : ''}
                  onChange={(e) => {
                    const min = parseFloat(e.target.value) || group.min;
                    const max = Array.isArray(currentValue) ? currentValue[1] : group.max;
                    handleFilterChange(group.id, [min, max]);
                  }}
                />
              </div>
              <div>
                <Label htmlFor={`${group.id}-max`} className="text-xs text-muted-foreground">
                  Max {group.unit}
                </Label>
                <Input
                  id={`${group.id}-max`}
                  type="number"
                  placeholder={group.max?.toString()}
                  value={Array.isArray(currentValue) ? currentValue[1] : ''}
                  onChange={(e) => {
                    const max = parseFloat(e.target.value) || group.max;
                    const min = Array.isArray(currentValue) ? currentValue[0] : group.min;
                    handleFilterChange(group.id, [min, max]);
                  }}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const containerClasses = cn(
    "space-y-4",
    variant === 'modal' && "p-4",
    variant === 'sidebar' && "p-4 border-r",
    variant === 'inline' && "p-0",
    className
  );

  return (
    <div className={containerClasses}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Filters</h3>
          {getActiveFilterCount() > 0 && (
            <Badge variant="primary" className="text-xs">
              {getActiveFilterCount()}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {getActiveFilterCount() > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearAll}>
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <Separator />

      {/* Filter Groups */}
      <div 
        className="space-y-3 overflow-y-auto"
        style={{ maxHeight: variant === 'modal' ? maxHeight : 'none' }}
      >
        {filters?.map(renderFilterGroup)}
      </div>

      {/* Actions */}
      {variant === 'modal' && (
        <>
          <Separator />
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={handleClearAll}>
              Clear All
            </Button>
            <Button className="flex-1" onClick={handleApply}>
              Apply Filters
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

// Predefined filter configurations for common e-commerce use cases
export const createProductFilters = (): FilterGroup[] => [
  {
    id: 'price',
    title: 'Price Range',
    type: 'range',
    min: 0,
    max: 10000,
    step: 100,
    unit: '₹',
    icon: Tag
  },
  {
    id: 'rating',
    title: 'Customer Rating',
    type: 'checkbox',
    options: [
      { id: '4+', label: '4+ Stars', value: 4, count: 1234 },
      { id: '3+', label: '3+ Stars', value: 3, count: 567 },
      { id: '2+', label: '2+ Stars', value: 2, count: 89 },
      { id: '1+', label: '1+ Stars', value: 1, count: 12 }
    ],
    icon: Star
  },
  {
    id: 'delivery',
    title: 'Delivery Time',
    type: 'radio',
    options: [
      { id: 'same-day', label: 'Same Day', value: 'same-day', count: 234 },
      { id: 'next-day', label: 'Next Day', value: 'next-day', count: 567 },
      { id: '2-3-days', label: '2-3 Days', value: '2-3-days', count: 890 },
      { id: 'week', label: 'Within a Week', value: 'week', count: 123 }
    ],
    icon: Clock
  },
  {
    id: 'availability',
    title: 'Availability',
    type: 'checkbox',
    options: [
      { id: 'in-stock', label: 'In Stock', value: 'in-stock', count: 1234 },
      { id: 'ready-to-ship', label: 'Ready to Ship', value: 'ready-to-ship', count: 567 },
      { id: 'custom', label: 'Custom Orders', value: 'custom', count: 89 }
    ],
    icon: Truck
  },
  {
    id: 'location',
    title: 'Delivery Location',
    type: 'select',
    options: [
      { id: 'bangalore', label: 'Bangalore', value: 'bangalore', count: 1234 },
      { id: 'mumbai', label: 'Mumbai', value: 'mumbai', count: 567 },
      { id: 'delhi', label: 'Delhi', value: 'delhi', count: 890 },
      { id: 'chennai', label: 'Chennai', value: 'chennai', count: 234 }
    ],
    icon: MapPin
  }
];
