import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5",
  {
    variants: {
      status: {
        success: "text-success",
        warning: "text-warning", 
        error: "text-destructive",
        info: "text-info",
        pending: "text-muted-foreground",
        active: "text-primary",
        inactive: "text-muted-foreground",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      status: "pending",
      size: "default",
    },
  },
);

export interface StatusBadgeProps 
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusBadgeVariants> {
  icon?: React.ReactNode;
  showIcon?: boolean;
}

const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ className, status, size, icon, showIcon = false, children, ...props }, ref) => {
    const getBadgeVariant = (status: string) => {
      switch (status) {
        case 'success':
          return 'success';
        case 'warning':
          return 'warning';
        case 'error':
          return 'destructive';
        case 'info':
          return 'info';
        default:
          return 'secondary';
      }
    };

    return (
      <div 
        ref={ref} 
        className={cn(statusBadgeVariants({ status, size }), className)} 
        {...props}
      >
        {showIcon && icon && (
          <span className="flex-shrink-0">
            {icon}
          </span>
        )}
        <Badge variant={getBadgeVariant(status || 'pending')}>
          {children}
        </Badge>
      </div>
    );
  }
);

StatusBadge.displayName = "StatusBadge";

export { StatusBadge, statusBadgeVariants };
