import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { CalendarIcon, Download, FileSpreadsheet, FileText, BarChart3, Package, ShoppingBag, TrendingUp } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface ExportFilters {
  dateRange: {
    from: Date | null;
    to: Date | null;
  };
  reportTypes: string[];
  format: 'csv' | 'pdf' | 'excel';
  includeCharts: boolean;
  includeDetails: boolean;
}

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (filters: ExportFilters) => void;
}

const ExportReportModal = ({ isOpen, onClose, onExport }: ExportReportModalProps) => {
  const [filters, setFilters] = useState<ExportFilters>({
    dateRange: {
      from: new Date(new Date().setDate(new Date().getDate() - 30)),
      to: new Date()
    },
    reportTypes: ['sales-overview'],
    format: 'csv',
    includeCharts: false,
    includeDetails: true
  });

  const reportTypes = [
    {
      id: 'sales-overview',
      name: 'Sales Overview',
      description: 'Revenue, orders, and performance metrics',
      icon: TrendingUp,
      color: 'text-success'
    },
    {
      id: 'product-performance',
      name: 'Product Performance',
      description: 'Best selling products and inventory analysis',
      icon: Package,
      color: 'text-primary'
    },
    {
      id: 'order-details',
      name: 'Order Details',
      description: 'Complete order history with customer info',
      icon: ShoppingBag,
      color: 'text-secondary'
    },
    {
      id: 'financial-summary',
      name: 'Financial Summary',
      description: 'Payments, commissions, and profit analysis',
      icon: BarChart3,
      color: 'text-accent'
    }
  ];

  const formatOptions = [
    { id: 'csv', name: 'CSV', icon: FileSpreadsheet, description: 'Excel compatible spreadsheet' },
    { id: 'pdf', name: 'PDF', icon: FileText, description: 'Professional report with charts' },
    { id: 'excel', name: 'Excel', icon: FileSpreadsheet, description: 'Native Excel file with formulas' }
  ];

  const handleReportTypeToggle = (reportId: string) => {
    setFilters(prev => ({
      ...prev,
      reportTypes: prev.reportTypes.includes(reportId)
        ? prev.reportTypes?.filter(id => id !== reportId)
        : [...prev.reportTypes, reportId]
    }));
  };

  const handleDateChange = (field: 'from' | 'to', date: Date | undefined) => {
    setFilters(prev => ({
      ...prev,
      dateRange: {
        ...prev.dateRange,
        [field]: date || null
      }
    }));
  };

  const handleExport = () => {
    if (filters.reportTypes?.length === 0) {
      toast({
        title: "Select Report Types",
        description: "Please select at least one report type to export",
        variant: "destructive",
      });
      return;
    }

    onExport(filters);
    
    toast({
      title: "Export Started!",
      description: `Generating ${filters.reportTypes?.length} report(s) in ${filters.format?.toUpperCase()} format`,
    });
    
    // Mock download process
    setTimeout(() => {
      toast({
        title: "Download Ready!",
        description: "Your report has been downloaded successfully",
      });
    }, 2000);
    
    onClose();
  };

  const getSelectedReportsCount = () => filters.reportTypes?.length;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Analytics Report
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Date Range Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                Report Period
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
                          !filters.dateRange.from && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {filters.dateRange.from ? format(filters.dateRange.from, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={filters.dateRange.from || undefined}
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
                          !filters.dateRange.to && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {filters.dateRange.to ? format(filters.dateRange.to, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={filters.dateRange.to || undefined}
                        onSelect={(date) => handleDateChange('to', date)}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date();
                    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                    setFilters(prev => ({
                      ...prev,
                      dateRange: { from: lastWeek, to: today }
                    }));
                  }}
                >
                  Last 7 Days
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date();
                    const lastMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
                    setFilters(prev => ({
                      ...prev,
                      dateRange: { from: lastMonth, to: today }
                    }));
                  }}
                >
                  Last 30 Days
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const today = new Date();
                    const lastQuarter = new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000);
                    setFilters(prev => ({
                      ...prev,
                      dateRange: { from: lastQuarter, to: today }
                    }));
                  }}
                >
                  Last Quarter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Report Type Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Report Types
                {getSelectedReportsCount() > 0 && (
                  <Badge className="ml-2">{getSelectedReportsCount()} selected</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {reportTypes?.map(report => {
                const ReportIcon = report.icon;
                const isSelected = filters.reportTypes.includes(report.id);
                
                return (
                  <div
                    key={report.id}
                    className={`
                      border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md
                      ${isSelected ? 'border-primary bg-primary/5' : 'border-muted hover:border-gray-300'}
                    `}
                    onClick={() => handleReportTypeToggle(report.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => handleReportTypeToggle(report.id)}
                        className="mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <ReportIcon className={`h-4 w-4 ${report.color}`} />
                          <h4 className="font-medium text-sm">{report.name}</h4>
                        </div>
                        <p className="text-xs text-muted-foreground">{report.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Format Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Export Format</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {formatOptions?.map(format => {
                  const FormatIcon = format.icon;
                  const isSelected = filters.format === format.id;
                  
                  return (
                    <Button
                      key={format.id}
                      variant={isSelected ? "default" : "outline"}
                      className="h-auto p-4 flex flex-col items-center gap-2"
                      onClick={() => setFilters(prev => ({ ...prev, format: format.id as any }))}
                    >
                      <FormatIcon className="h-6 w-6" />
                      <div className="text-center">
                        <div className="font-medium text-sm">{format.name}</div>
                        <div className="text-xs opacity-70">{format.description}</div>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Export Options */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Export Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Include Charts & Graphs</p>
                  <p className="text-xs text-muted-foreground">Add visual charts to PDF reports</p>
                </div>
                <Checkbox
                  checked={filters.includeCharts}
                  onCheckedChange={(checked) => setFilters(prev => ({ ...prev, includeCharts: !!checked }))}
                  disabled={filters.format === 'csv'}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Include Detailed Data</p>
                  <p className="text-xs text-muted-foreground">Include individual transaction details</p>
                </div>
                <Checkbox
                  checked={filters.includeDetails}
                  onCheckedChange={(checked) => setFilters(prev => ({ ...prev, includeDetails: !!checked }))}
                />
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Export Summary */}
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-medium text-sm mb-2">Export Summary</h4>
            <div className="text-sm space-y-1 text-muted-foreground">
              <p>• Period: {filters.dateRange.from && filters.dateRange.to ? 
                `${format(filters.dateRange.from, "MMM d")} - ${format(filters.dateRange.to, "MMM d, yyyy")}` :
                'Select date range'}</p>
              <p>• Reports: {getSelectedReportsCount()} type(s) selected</p>
              <p>• Format: {filters.format?.toUpperCase()}</p>
              <p>• Options: {filters.includeCharts ? 'Charts included' : 'No charts'}, {filters.includeDetails ? 'Detailed data' : 'Summary only'}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-6 border-t">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              className="flex-1"
              disabled={filters.reportTypes?.length === 0}
            >
              <Download className="h-4 w-4 mr-2" />
              Export Report{getSelectedReportsCount() > 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export { ExportReportModal };