import { useState } from "react";
import { Button } from "./button";
import { Badge } from "./badge";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "./dropdown-menu";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  PieChart,
  LineChart,
  Activity,
  Calendar,
  Filter,
  Download,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface AnalyticsMetric {
  id: string;
  label: string;
  value: string | number;
  change: number;
  changeType: "increase" | "decrease" | "neutral";
  format?: "number" | "currency" | "percentage";
  icon: React.ComponentType<any>;
}

interface AnalyticsChart {
  id: string;
  title: string;
  type: "line" | "bar" | "pie" | "area";
  data: any[];
  icon: React.ComponentType<any>;
}

interface AnalyticsIntegrationProps {
  metrics: AnalyticsMetric[];
  charts: AnalyticsChart[];
  context?: "seller" | "kam" | "admin";
  onRefresh?: () => void;
  onExportAnalytics?: () => void;
  className?: string;
}

export function AnalyticsIntegration({
  metrics,
  charts,
  context = "seller",
  onRefresh,
  onExportAnalytics,
  className
}: AnalyticsIntegrationProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getContextStyles = () => {
    const contextStyles = {
      seller: "border-primary/20 bg-primary/5",
      kam: "border-warning/20 bg-warning/5",
      admin: "border-destructive/20 bg-destructive/5"
    };
    return contextStyles[context];
  };

  const formatValue = (value: string | number, format?: string) => {
    if (format === "currency") {
      return `₹${Number(value).toLocaleString()}`;
    }
    if (format === "percentage") {
      return `${value}%`;
    }
    return value.toLocaleString();
  };

  const getChangeIcon = (changeType: string) => {
    switch (changeType) {
      case "increase":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "decrease":
        return <TrendingDown className="h-4 w-4 text-destructive" />;
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case "increase":
        return "text-success";
      case "decrease":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefresh?.();
    } finally {
      setIsRefreshing(false);
    }
  };

  const timeRanges = [
    { id: "24h", label: "24 Hours" },
    { id: "7d", label: "7 Days" },
    { id: "30d", label: "30 Days" },
    { id: "90d", label: "90 Days" }
  ];

  return (
    <div className={cn("space-y-4", className)}>
      {/* Analytics Header */}
      <Card className={cn("border-2", getContextStyles())}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Analytics Dashboard
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Performance insights and trends
              </p>
            </div>
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    {timeRanges?.find(r => r.id === selectedTimeRange)?.label}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {timeRanges?.map((range) => (
                    <DropdownMenuItem
                      key={range.id}
                      onClick={() => setSelectedTimeRange(range.id)}
                    >
                      {range.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
              </Button>
              {onExportAnalytics && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onExportAnalytics}
                >
                  <Download className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics?.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.id} className="border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="text-2xl font-bold">{formatValue(metric.value, metric.format)}</p>
                  </div>
                  <Icon className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="flex items-center gap-1 mt-2">
                  {getChangeIcon(metric.changeType)}
                  <span className={cn("text-sm", getChangeColor(metric.changeType))}>
                    {Math.abs(metric.change)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {charts?.map((chart) => {
          const Icon = chart.icon;
          return (
            <Card key={chart.id} className="border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Icon className="h-5 w-5" />
                    {chart.title}
                  </CardTitle>
                  <Badge variant="outline">{chart.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="h-64 flex items-center justify-center bg-muted/20 rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Chart visualization would go here
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {chart.data?.length} data points
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// Context-specific analytics configurations
export const getSellerAnalytics = (): { metrics: AnalyticsMetric[], charts: AnalyticsChart[] } => ({
  metrics: [
    {
      id: "total-orders",
      label: "Total Orders",
      value: 156,
      change: 12.5,
      changeType: "increase",
      format: "number",
      icon: Activity
    },
    {
      id: "revenue",
      label: "Revenue",
      value: 245000,
      change: 8.2,
      changeType: "increase",
      format: "currency",
      icon: TrendingUp
    },
    {
      id: "avg-order-value",
      label: "Avg Order Value",
      value: 1570,
      change: -2.1,
      changeType: "decrease",
      format: "currency",
      icon: BarChart3
    },
    {
      id: "completion-rate",
      label: "Completion Rate",
      value: 94.5,
      change: 1.2,
      changeType: "increase",
      format: "percentage",
      icon: PieChart
    }
  ],
  charts: [
    {
      id: "orders-trend",
      title: "Orders Trend",
      type: "line",
      data: [],
      icon: LineChart
    },
    {
      id: "revenue-breakdown",
      title: "Revenue Breakdown",
      type: "pie",
      data: [],
      icon: PieChart
    }
  ]
});

export const getKAMAnalytics = (): { metrics: AnalyticsMetric[], charts: AnalyticsChart[] } => ({
  metrics: [
    {
      id: "total-vendors",
      label: "Total Vendors",
      value: 47,
      change: 5.2,
      changeType: "increase",
      format: "number",
      icon: Activity
    },
    {
      id: "high-performers",
      label: "High Performers",
      value: 12,
      change: 15.0,
      changeType: "increase",
      format: "number",
      icon: TrendingUp
    },
    {
      id: "at-risk-vendors",
      label: "At Risk Vendors",
      value: 3,
      change: -25.0,
      changeType: "decrease",
      format: "number",
      icon: TrendingDown
    },
    {
      id: "avg-rating",
      label: "Avg Rating",
      value: 4.2,
      change: 0.5,
      changeType: "increase",
      format: "number",
      icon: BarChart3
    }
  ],
  charts: [
    {
      id: "vendor-performance",
      title: "Vendor Performance",
      type: "bar",
      data: [],
      icon: BarChart3
    },
    {
      id: "category-breakdown",
      title: "Category Breakdown",
      type: "pie",
      data: [],
      icon: PieChart
    }
  ]
});

export const getAdminAnalytics = (): { metrics: AnalyticsMetric[], charts: AnalyticsChart[] } => ({
  metrics: [
    {
      id: "total-users",
      label: "Total Users",
      value: 1247,
      change: 8.5,
      changeType: "increase",
      format: "number",
      icon: Activity
    },
    {
      id: "active-users",
      label: "Active Users",
      value: 892,
      change: 12.3,
      changeType: "increase",
      format: "number",
      icon: TrendingUp
    },
    {
      id: "system-health",
      label: "System Health",
      value: 99.9,
      change: 0.1,
      changeType: "increase",
      format: "percentage",
      icon: BarChart3
    },
    {
      id: "disputes",
      label: "Open Disputes",
      value: 5,
      change: -40.0,
      changeType: "decrease",
      format: "number",
      icon: TrendingDown
    }
  ],
  charts: [
    {
      id: "user-growth",
      title: "User Growth",
      type: "line",
      data: [],
      icon: LineChart
    },
    {
      id: "system-metrics",
      title: "System Metrics",
      type: "area",
      data: [],
      icon: Activity
    }
  ]
});
