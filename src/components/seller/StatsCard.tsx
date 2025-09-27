import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: {
    direction: "up" | "down";
    value: string;
  };
  format?: "currency" | "rating" | "number";
  color?: string;
}

const StatsCard = ({ icon: Icon, label, value, trend, format = "number", color = "text-primary" }: StatsCardProps) => {
  const formatValue = () => {
    switch (format) {
      case "currency":
        return typeof value === "string" ? value : `₹${value.toLocaleString()}`;
      case "rating":
        return (
          <div className="flex items-center gap-1">
            <span className="text-2xl font-semibold">{value}</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-sm ${i < Math.floor(Number(value)) ? 'text-accent' : 'text-muted-foreground'}`}>
                  ★
                </span>
              ))}
            </div>
          </div>
        );
      default:
        return <span className="text-2xl font-semibold">{value}</span>;
    }
  };

  return (
    <Card className="border">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
            <Icon className={`h-6 w-6 ${color}`} />
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="mb-1">
              {formatValue()}
            </div>
            <p className="text-sm font-medium text-muted-foreground truncate">{label}</p>
            {trend && (
              <p className="text-xs text-muted-foreground mt-1">
                <span className={trend.direction === "up" ? "text-success" : "text-destructive"}>
                  {trend.direction === "up" ? "↗" : "↘"} {trend.value}
                </span>
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export { StatsCard };