import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  bundleSize: number;
}

export const usePerformanceMonitor = (componentName: string) => {
  const startTime = useRef<number>(Date.now());
  const renderStartTime = useRef<number>(0);

  useEffect(() => {
    // Measure component load time
    const loadTime = Date.now() - startTime.current;
    
    // Measure render time
    const renderTime = performance.now() - renderStartTime.current;
    
    // Collect performance metrics
    const metrics: PerformanceMetrics = {
      loadTime,
      renderTime,
      memoryUsage: (performance as any).memory?.usedJSHeapSize || 0,
      bundleSize: 0 // Would be calculated from webpack stats
    };
    
    // Log performance data
    console.log(`[Performance] ${componentName}:`, metrics);
    
    // Send to analytics service
    if (process.env.NODE_ENV === 'production') {
      // sendToAnalytics('performance', { component: componentName, ...metrics });
    }
  });

  const startRender = () => {
    renderStartTime.current = performance.now();
  };

  const measureAsync = async <T>(operation: () => Promise<T>, operationName: string): Promise<T> => {
    const start = performance.now();
    try {
      const result = await operation();
      const duration = performance.now() - start;
      console.log(`[Performance] ${operationName} took ${duration.toFixed(2)}ms`);
      return result;
    } catch (error) {
      const duration = performance.now() - start;
      console.error(`[Performance] ${operationName} failed after ${duration.toFixed(2)}ms:`, error);
      throw error;
    }
  };

  return {
    startRender,
    measureAsync
  };
};

// Bundle size monitoring
export const useBundleSizeMonitor = () => {
  useEffect(() => {
    // Monitor bundle size in development
    if (process.env.NODE_ENV === 'development') {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name.includes('.js') || entry.name.includes('.css')) {
            console.log(`[Bundle Size] ${entry.name}: ${entry.transferSize} bytes`);
          }
        }
      });
      
      observer.observe({ entryTypes: ['resource'] });
      
      return () => observer.disconnect();
    }
  }, []);
};

// Memory usage monitoring
export const useMemoryMonitor = () => {
  useEffect(() => {
    const monitor = () => {
      if ((performance as any).memory) {
        const memory = (performance as any).memory;
        console.log(`[Memory] Used: ${(memory.usedJSHeapSize / 1024 / 1024).toFixed(2)}MB, Total: ${(memory.totalJSHeapSize / 1024 / 1024).toFixed(2)}MB`);
      }
    };
    
    const interval = setInterval(monitor, 10000); // Monitor every 10 seconds
    return () => clearInterval(interval);
  }, []);
};

export default usePerformanceMonitor;
