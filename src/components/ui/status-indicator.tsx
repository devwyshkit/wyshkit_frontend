import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

/**
 * StatusIndicator - Unified status display component
 * Consolidates StatusIndicator and StatusIndicator into a single, flexible component
 * 
 * @param variant - Display style: 'badge' (default) or 'chip'
 * @param status - Status type with proper design token usage
 * @param size - Size variant: 'sm', 'default', or 'lg'
 * @param showIcon - Whether to show status icon
 * @param icon - Custom icon component
 */
const statusIndicatorVariants = cva(
  "inline-flex items-center gap-1.5 transition-colors",
  {
    variants: {
      variant: {
        badge: "rounded-md",
        chip: "rounded-full",
      },
      status: {
        // Design token compliant status colors
        pending: "text-warning-foreground",
        confirmed: "text-info-foreground", 
        inProgress: "text-tertiary-foreground",
        shipped: "text-primary-foreground",
        delivered: "text-success-foreground",
        cancelled: "text-error-foreground",
        refunded: "text-muted-foreground",
        ready: "text-success-foreground",
        custom: "text-secondary-foreground",
        featured: "text-primary-foreground",
        bulk: "text-tertiary-foreground",
        // Business-specific statuses
        approved: "text-success-foreground",
        rejected: "text-error-foreground",
        completed: "text-primary-foreground",
        active: "text-success-foreground",
        inactive: "text-muted-foreground",
      },
      size: {
        sm: "text-xs px-2 py-0.5",
        default: "text-sm md:text-sm md:text-base px-2.5 py-0.5", 
        lg: "text-sm md:text-base px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "badge",
      status: "pending",
      size: "default",
    },
  }
);

const statusBadgeVariants = cva(
  "border font-medium",
  {
    variants: {
      status: {
        // Design token compliant badge colors
        pending: "bg-warning-container text-warning-foreground border-warning",
        confirmed: "bg-info-container text-info-foreground border-info",
        inProgress: "bg-tertiary-container text-tertiary-foreground border-tertiary",
        shipped: "bg-primary-container text-primary-foreground border-primary",
        delivered: "bg-success-container text-success-foreground border-success",
        cancelled: "bg-error-container text-error-foreground border-error",
        refunded: "bg-surface-variant text-on-surface-variant border-outline",
        ready: "bg-success-container text-success-foreground border-success",
        custom: "bg-secondary-container text-secondary-foreground border-secondary",
        featured: "bg-primary-container text-primary-foreground border-primary",
        bulk: "bg-tertiary-container text-tertiary-foreground border-tertiary",
        // Business-specific statuses
        approved: "bg-success-container text-success-foreground border-success",
        rejected: "bg-error-container text-error-foreground border-error",
        completed: "bg-primary-container text-primary-foreground border-primary",
        active: "bg-success text-success-foreground border-success font-semibold",
        inactive: "bg-surface-variant text-on-surface-variant border-outline",
      },
    },
  }
);

const statusChipVariants = cva(
  "font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      status: {
        // Design token compliant chip colors (using CSS variables)
        pending: "bg-[hsl(var(--warning-container))] text-[hsl(var(--on-warning-container))] border border-[hsl(var(--warning))]",
        confirmed: "bg-[hsl(var(--info-container))] text-[hsl(var(--on-info-container))] border border-[hsl(var(--info))]",
        inProgress: "bg-[hsl(var(--tertiary-container))] text-[hsl(var(--on-tertiary-container))] border border-[hsl(var(--tertiary))]",
        shipped: "bg-[hsl(var(--primary-container))] text-[hsl(var(--on-primary-container))] border border-[hsl(var(--primary))]",
        delivered: "bg-[hsl(var(--success-container))] text-[hsl(var(--on-success-container))] border border-[hsl(var(--success))]",
        cancelled: "bg-[hsl(var(--error-container))] text-[hsl(var(--on-error-container))] border border-[hsl(var(--error))]",
        refunded: "bg-[hsl(var(--surface-variant))] text-[hsl(var(--on-surface-variant))] border border-[hsl(var(--outline))]",
        ready: "bg-[hsl(var(--success-container))] text-[hsl(var(--on-success-container))] border border-[hsl(var(--success))]",
        custom: "bg-[hsl(var(--secondary-container))] text-[hsl(var(--on-secondary-container))] border border-[hsl(var(--secondary))]",
        featured: "bg-[hsl(var(--primary-container))] text-[hsl(var(--on-primary-container))] border border-[hsl(var(--primary))]",
        bulk: "bg-[hsl(var(--tertiary-container))] text-[hsl(var(--on-tertiary-container))] border border-[hsl(var(--tertiary))]",
        // Business-specific statuses
        approved: "bg-[hsl(var(--success-container))] text-[hsl(var(--on-success-container))] border border-[hsl(var(--success))]",
        rejected: "bg-[hsl(var(--error-container))] text-[hsl(var(--on-error-container))] border border-[hsl(var(--error))]",
        completed: "bg-[hsl(var(--primary-container))] text-[hsl(var(--on-primary-container))] border border-[hsl(var(--primary))]",
        active: "bg-[hsl(var(--success))] text-[hsl(var(--on-success))] border border-[hsl(var(--success))] font-semibold",
        inactive: "bg-[hsl(var(--surface-variant))] text-[hsl(var(--on-surface-variant))] border border-[hsl(var(--outline))]",
      },
    },
  }
);

export interface StatusIndicatorProps 
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusIndicatorVariants> {
  icon?: React.ReactNode;
  showIcon?: boolean;
}

const StatusIndicator = React.forwardRef<HTMLDivElement, StatusIndicatorProps>(
  ({ className, variant, status, size, icon, showIcon = false, children, ...props }, ref) => {
    if (variant === "chip") {
      return (
        <div
          ref={ref}
          className={cn(
            statusIndicatorVariants({ variant, status, size }),
            statusChipVariants({ status }),
            className
          )}
          {...props}
        >
          {showIcon && icon && (
            <span className="flex-shrink-0">
              {icon}
            </span>
          )}
          {children}
        </div>
      );
    }

    // Badge variant (default)
    return (
      <div 
        ref={ref} 
        className={cn(statusIndicatorVariants({ variant, status, size }), className)} 
        {...props}
      >
        {showIcon && icon && (
          <span className="flex-shrink-0">
            {icon}
          </span>
        )}
        <Badge 
          className={cn(statusBadgeVariants({ status }))}
          variant="secondary"
        >
          {children}
        </Badge>
      </div>
    );
  }
);

StatusIndicator.displayName = "StatusIndicator";

export { StatusIndicator, statusIndicatorVariants, statusBadgeVariants, statusChipVariants };

// Convenience exports for backward compatibility
export const StatusBadge = StatusIndicator;
export const StatusChip = (props: Omit<StatusIndicatorProps, 'variant'>) => 
  <StatusIndicator {...props} variant="chip" />;
