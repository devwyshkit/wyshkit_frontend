import { useState } from "react";
import { Button } from "./button";
import { Badge } from "./badge";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from "./dropdown-menu";
import { 
  Download, 
  FileText, 
  Table, 
  BarChart3,
  Calendar,
  Filter,
  CheckCircle,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface ExportFormat {
  id: string;
  label: string;
  extension: string;
  icon: React.ComponentType<any>;
  description: string;
}

interface ExportOptions {
  includeHeaders: boolean;
  dateRange: {
    start: Date;
    end: Date;
  };
  filters: Record<string, any>;
  columns: string[];
}

interface ExportSystemProps<T> {
  data: T[];
  context?: "seller" | "kam" | "admin";
  onExport: (format: string, options: ExportOptions) => Promise<void>;
  className?: string;
}

export function ExportSystem<T>({
  data,
  context = "seller",
  onExport,
  className
}: ExportSystemProps<T>) {
  const [isExporting, setIsExporting] = useState<string | null>(null);
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    includeHeaders: true,
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      end: new Date()
    },
    filters: {},
    columns: []
  });

  const formats: ExportFormat[] = [
    {
      id: "csv",
      label: "CSV",
      extension: ".csv",
      icon: Table,
      description: "Comma-separated values for Excel"
    },
    {
      id: "xlsx",
      label: "Excel",
      extension: ".xlsx",
      icon: FileText,
      description: "Excel spreadsheet format"
    },
    {
      id: "pdf",
      label: "PDF",
      extension: ".pdf",
      icon: FileText,
      description: "PDF report format"
    },
    {
      id: "json",
      label: "JSON",
      extension: ".json",
      icon: BarChart3,
      description: "JSON data format"
    }
  ];

  const getContextStyles = () => {
    const contextStyles = {
      seller: "border-primary/20 bg-primary/5",
      kam: "border-warning/20 bg-warning/5",
      admin: "border-destructive/20 bg-destructive/5"
    };
    return contextStyles[context];
  };

  const handleExport = async (format: string) => {
    setIsExporting(format);
    try {
      await onExport(format, exportOptions);
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setIsExporting(null);
    }
  };

  const getContextLabel = () => {
    const labels = {
      seller: "Orders",
      kam: "Vendors",
      admin: "Data"
    };
    return labels[context];
  };

  return (
    <Card className={cn("border-2", getContextStyles(), className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export {getContextLabel()}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Export {data?.length} {getContextLabel().toLowerCase()} in various formats
            </p>
          </div>
          <Badge variant="secondary">
            {data?.length} items
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 gap-2">
          {formats?.map((format) => {
            const Icon = format.icon;
            const isCurrentlyExporting = isExporting === format.id;
            
            return (
              <Button
                key={format.id}
                variant="outline"
                size="sm"
                onClick={() => handleExport(format.id)}
                disabled={isCurrentlyExporting}
                className="flex items-center gap-2 h-auto py-3"
              >
                {isCurrentlyExporting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
                <div className="text-left">
                  <div className="font-medium">{format.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {format.description}
                  </div>
                </div>
              </Button>
            );
          })}
        </div>

        {/* Export Options */}
        <div className="mt-4 p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Export Options</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-3 w-3 text-success" />
              <span>Include headers</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3 text-primary" />
              <span>Last 30 days</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Context-specific export configurations
export const getSellerExportConfig = () => ({
  defaultColumns: ["id", "product", "customer", "amount", "status", "time"],
  dateField: "time",
  filters: ["status", "customer", "product"]
});

export const getKAMExportConfig = () => ({
  defaultColumns: ["name", "businessName", "rating", "monthlySales", "ordersCount", "status"],
  dateField: "lastContact",
  filters: ["status", "category", "location"]
});

export const getAdminExportConfig = () => ({
  defaultColumns: ["id", "name", "email", "role", "status", "lastActive"],
  dateField: "lastActive",
  filters: ["role", "status", "location"]
});
