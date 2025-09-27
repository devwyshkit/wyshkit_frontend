import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Package, AlertCircle } from "lucide-react";

interface Order {
  id: string;
  product: string;
  customer: string;
  amount: string;
  status: "new" | "preview-needed" | "in-progress" | "completed" | "low-stock";
  time: string;
  action: string;
}

interface OrderCardProps {
  order: Order;
  onAction?: (orderId: string) => void;
}

const OrderCard = ({ order, onAction }: OrderCardProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "preview-needed":
        return { 
          bg: "bg-warning/10", 
          text: "text-warning", 
          label: "Preview Needed",
          icon: AlertCircle,
          color: "text-warning"
        };
      case "new":
        return { 
          bg: "bg-info/10", 
          text: "text-info", 
          label: "New Order",
          icon: Package,
          color: "text-info"
        };
      case "low-stock":
        return { 
          bg: "bg-destructive/10", 
          text: "text-destructive", 
          label: "Low Stock",
          icon: AlertCircle,
          color: "text-destructive"
        };
      case "in-progress":
        return { 
          bg: "bg-secondary/20", 
          text: "text-secondary", 
          label: "In Progress",
          icon: Clock,
          color: "text-secondary"
        };
      default:
        return { 
          bg: "bg-success/10", 
          text: "text-success", 
          label: "Completed",
          icon: Package,
          color: "text-success"
        };
    }
  };

  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  return (
    <Card className="border transition-all duration-200 hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            {/* Order Header */}
            <div className="flex items-center gap-2 mb-2">
              <StatusIcon className={`h-4 w-4 ${statusConfig.color}`} />
              <span className="font-medium text-sm">#{order.id}</span>
              <Badge className={`${statusConfig.bg} ${statusConfig.text} text-xs`}>
                {statusConfig.label}
              </Badge>
              <span className="text-xs text-muted-foreground ml-auto">{order.time}</span>
            </div>
            
            {/* Product Details */}
            <div className="space-y-1">
              <p className="text-sm font-medium truncate">{order.product}</p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-primary">{order.amount}</span> • {order.customer}
              </p>
            </div>
          </div>
          
          {/* Action Button */}
          <Button 
            size="sm" 
            variant="outline"
            className="ml-3 shrink-0"
            onClick={() => onAction?.(order.id)}
          >
            {order.action}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export { OrderCard };