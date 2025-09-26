import * as React from "react";

import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "business" | "admin" | "customer";
  context?: "seller" | "kam" | "admin" | "customer";
  interactive?: boolean;
  hover?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(({ 
  className, 
  variant = "default", 
  context,
  interactive = false,
  hover = false,
  ...props 
}, ref) => {
  const getVariantStyles = () => {
    const baseStyles = "rounded-lg border text-card-foreground";
    const variantStyles = {
      default: "bg-card shadow-sm",
      business: "bg-card shadow-md border-2",
      admin: "bg-muted/20 shadow-lg border-2",
      customer: "bg-background shadow-sm"
    };
    return `${baseStyles} ${variantStyles[variant]}`;
  };

  const getContextStyles = () => {
    if (!context) return "";
    const contextStyles = {
      seller: "border-primary/20",
      kam: "border-warning/20",
      admin: "border-destructive/20",
      customer: "border-border"
    };
    return contextStyles[context];
  };

  const getInteractiveStyles = () => {
    if (!interactive) return "";
    return "cursor-pointer transition-all duration-200";
  };

  const getHoverStyles = () => {
    if (!hover) return "";
    return "hover:shadow-lg hover:scale-[1.02] transition-all duration-200";
  };

  return (
    <div 
      ref={ref} 
      className={cn(
        getVariantStyles(),
        getContextStyles(),
        getInteractiveStyles(),
        getHoverStyles(),
        className
      )} 
      {...props} 
    />
  );
});
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />,
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
