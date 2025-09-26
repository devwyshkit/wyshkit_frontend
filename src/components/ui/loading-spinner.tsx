import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const loadingSpinnerVariants = cva(
  "animate-spin rounded-full border-2 border-solid",
  {
    variants: {
      size: {
        sm: "h-4 w-4 border-[1.5px]",
        default: "h-6 w-6",
        lg: "h-8 w-8 border-[3px]",
        xl: "h-12 w-12 border-[4px]",
      },
      variant: {
        default: "border-muted border-t-primary",
        primary: "border-primary/20 border-t-primary",
        secondary: "border-secondary/20 border-t-secondary",
        success: "border-success/20 border-t-success",
        warning: "border-warning/20 border-t-warning",
        destructive: "border-destructive/20 border-t-destructive",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  },
);

export interface LoadingSpinnerProps 
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof loadingSpinnerVariants> {
  label?: string;
}

const LoadingSpinner = React.forwardRef<HTMLDivElement, LoadingSpinnerProps>(
  ({ className, size, variant, label = "Loading...", ...props }, ref) => {
    return (
      <div 
        ref={ref} 
        className={cn("flex items-center justify-center", className)} 
        {...props}
      >
        <div 
          className={loadingSpinnerVariants({ size, variant })}
          role="status"
          aria-label={label}
        >
          <span className="sr-only">{label}</span>
        </div>
      </div>
    );
  }
);

LoadingSpinner.displayName = "LoadingSpinner";

// Convenience components for common use cases
export const LoadingSpinnerSmall = React.forwardRef<HTMLDivElement, Omit<LoadingSpinnerProps, 'size'>>(
  (props, ref) => <LoadingSpinner ref={ref} size="sm" {...props} />
);

export const LoadingSpinnerLarge = React.forwardRef<HTMLDivElement, Omit<LoadingSpinnerProps, 'size'>>(
  (props, ref) => <LoadingSpinner ref={ref} size="lg" {...props} />
);

export const LoadingSpinnerPage = React.forwardRef<HTMLDivElement, Omit<LoadingSpinnerProps, 'size'>>(
  (props, ref) => (
    <div className="flex min-h-[200px] items-center justify-center">
      <LoadingSpinner ref={ref} size="xl" {...props} />
    </div>
  )
);

LoadingSpinnerSmall.displayName = "LoadingSpinnerSmall";
LoadingSpinnerLarge.displayName = "LoadingSpinnerLarge";
LoadingSpinnerPage.displayName = "LoadingSpinnerPage";

export { LoadingSpinner, loadingSpinnerVariants };
