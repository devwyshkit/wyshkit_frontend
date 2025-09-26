import React, { Suspense, lazy, ComponentType } from "react";
import { Card, CardContent } from "./card";
import { LoadingSpinner } from "./loading-spinner";
import { cn } from "@/lib/utils";

// Loading fallback component
interface LoadingFallbackProps {
  className?: string;
  message?: string;
}

export function LoadingFallback({ className, message = "Loading..." }: LoadingFallbackProps) {
  return (
    <Card className={cn("border-dashed", className)}>
      <CardContent className="flex flex-col items-center justify-center p-8">
        <LoadingSpinner size="lg" />
        <p className="text-sm text-muted-foreground mt-4">{message}</p>
      </CardContent>
    </Card>
  );
}

// Generic lazy loading wrapper
interface LazyWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}

export function LazyWrapper({ children, fallback, className }: LazyWrapperProps) {
  return (
    <Suspense fallback={fallback || <LoadingFallback className={className} />}>
      {children}
    </Suspense>
  );
}

// Lazy loading hook for components
export function useLazyComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  fallback?: React.ReactNode
) {
  const LazyComponent = lazy(importFunc);
  
  return function LazyComponentWrapper(props: React.ComponentProps<T>) {
    return (
      <Suspense fallback={fallback || <LoadingFallback />}>
        <LazyComponent {...props} />
      </Suspense>
    );
  };
}

// Pre-configured lazy components for business platforms
// Note: Business data tables now use unified-business-system.tsx components

export const LazyAnalyticsIntegration = lazy(() => 
  import("./analytics-integration").then(module => ({ default: module.AnalyticsIntegration }))
);

export const LazyBulkOperations = lazy(() => 
  import("./bulk-operations").then(module => ({ default: module.BulkOperations }))
);

export const LazyExportSystem = lazy(() => 
  import("./export-system").then(module => ({ default: module.ExportSystem }))
);

// Lazy loading for entity cards
// Removed duplicate card components - using unified system instead
// export const LazyOrderCard = lazy(() => 
//   import("./business-cards").then(module => ({ default: module.OrderCard }))
// );

// export const LazyVendorCard = lazy(() => 
//   import("./business-cards").then(module => ({ default: module.VendorCard }))
// );

// export const LazyUserCard = lazy(() => 
//   import("./business-cards").then(module => ({ default: module.UserCard }))
// );

// Lazy loading for global search
// Note: Business global search now uses unified-business-system.tsx components

// Performance monitoring component
interface PerformanceMonitorProps {
  componentName: string;
  children: React.ReactNode;
}

export function PerformanceMonitor({ componentName, children }: PerformanceMonitorProps) {
  const startTime = performance.now();
  
  React.useEffect(() => {
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Log performance metrics
    console.log(`[Performance] ${componentName} rendered in ${renderTime.toFixed(2)}ms`);
    
    // Send to analytics if available
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'component_render', {
        component_name: componentName,
        render_time: renderTime
      });
    }
  });

  return <>{children}</>;
}

// Intersection Observer hook for lazy loading
export function useIntersectionObserver(
  ref: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
) {
  const [isIntersecting, setIsIntersecting] = React.useState(false);
  const [hasIntersected, setHasIntersected] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
        ...options
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref, options, hasIntersected]);

  return { isIntersecting, hasIntersected };
}

// Lazy loading with intersection observer
interface LazyIntersectionProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
  rootMargin?: string;
}

export function LazyIntersection({ 
  children, 
  fallback, 
  className,
  rootMargin = '50px'
}: LazyIntersectionProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref, { rootMargin });

  return (
    <div ref={ref} className={className}>
      {hasIntersected ? children : (fallback || <LoadingFallback />)}
    </div>
  );
}
