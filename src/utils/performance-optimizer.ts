// Performance Optimizer - WYSHKIT Customer UI
// Comprehensive performance optimization utilities

import React, { useCallback, useMemo, useRef, useEffect, useState } from 'react';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Debounce utility for performance optimization
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle utility for performance optimization
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Memoization utility for expensive calculations
export const memoize = <T extends (...args: any[]) => any>(
  func: T,
  keyGenerator?: (...args: Parameters<T>) => string
): T => {
  const cache = new Map<string, ReturnType<T>>();
  
  return ((...args: Parameters<T>) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = func(...args);
    cache.set(key, result);
    return result;
  }) as T;
};

// Virtual scrolling utility for large lists
export const useVirtualScrolling = (
  items: any[],
  itemHeight: number,
  containerHeight: number,
  overscan: number = 5
) => {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleRange = useMemo(() => {
    const start = Math.floor(scrollTop / itemHeight);
    const end = Math.min(
      start + Math.ceil(containerHeight / itemHeight) + overscan,
      items?.length
    );
    
    return { start: Math.max(0, start - overscan), end };
  }, [scrollTop, itemHeight, containerHeight, items?.length, overscan]);
  
  const visibleItems = useMemo(() => {
    return items?.slice(visibleRange.start, visibleRange.end).map((item, index) => ({
      ...item,
      index: visibleRange.start + index
    }));
  }, [items, visibleRange]);
  
  const totalHeight = items?.length * itemHeight;
  const offsetY = visibleRange.start * itemHeight;
  
  return {
    visibleItems,
    totalHeight,
    offsetY,
    setScrollTop
  };
};

// Image lazy loading utility
export const useLazyLoading = (src: string, options: IntersectionObserverInit = {}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageSrc(src);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
        ...options
      }
    );
    
    if (imgRef.current) {
      observer.observe(imgRef.current);
    }
    
    return () => observer.disconnect();
  }, [src, options]);
  
  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    setIsError(false);
  }, []);
  
  const handleError = useCallback(() => {
    setIsError(true);
    setIsLoaded(false);
  }, []);
  
  return {
    imgRef,
    imageSrc,
    isLoaded,
    isError,
    handleLoad,
    handleError
  };
};

// Bundle size optimization utilities
export const bundleOptimization = {
  // Dynamic import utility
  dynamicImport: <T>(importFn: () => Promise<T>) => {
    return useMemo(() => {
      let component: T | null = null;
      let promise: Promise<T> | null = null;
      
      return () => {
        if (component) return Promise.resolve(component);
        if (promise) return promise;
        
        promise = importFn().then(module => {
          component = module;
          return module;
        });
        
        return promise;
      };
    }, []);
  },
  
  // Code splitting utility
  createLazyComponent: <T extends React.ComponentType<any>>(
    importFn: () => Promise<{ default: T }>
  ) => {
    return React.lazy(importFn);
  }
};

// Memory optimization utilities
export const memoryOptimization = {
  // WeakMap for object references
  createWeakCache: <K extends object, V>() => {
    return new WeakMap<K, V>();
  },
  
  // Cleanup utility for event listeners
  useEventCleanup: (element: HTMLElement | null, event: string, handler: EventListener) => {
    useEffect(() => {
      if (!element) return;
      
      element.addEventListener(event, handler);
      return () => element.removeEventListener(event, handler);
    }, [element, event, handler]);
  },
  
  // AbortController for canceling requests
  useAbortController: () => {
    const abortControllerRef = useRef<AbortController | null>(null);
    
    const createAbortController = useCallback(() => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();
      return abortControllerRef.current;
    }, []);
    
    useEffect(() => {
      return () => {
        if (abortControllerRef.current) {
          abortControllerRef.current.abort();
        }
      };
    }, []);
    
    return createAbortController;
  }
};

// Rendering optimization utilities
export const renderingOptimization = {
  // useCallback optimization
  useOptimizedCallback: <T extends (...args: any[]) => any>(
    callback: T,
    deps: React.DependencyList
  ) => {
    return useCallback(callback, deps);
  },
  
  // useMemo optimization
  useOptimizedMemo: <T>(
    factory: () => T,
    deps: React.DependencyList
  ) => {
    return useMemo(factory, deps);
  },
  
  // React.memo optimization
  createMemoizedComponent: <P extends object>(
    Component: React.ComponentType<P>,
    areEqual?: (prevProps: P, nextProps: P) => boolean
  ) => {
    return React.memo(Component, areEqual);
  }
};

// Network optimization utilities
export const networkOptimization = {
  // Request deduplication
  createRequestDeduplicator: () => {
    const pendingRequests = new Map<string, Promise<any>>();
    
    return <T>(key: string, requestFn: () => Promise<T>): Promise<T> => {
      if (pendingRequests.has(key)) {
        return pendingRequests.get(key)!;
      }
      
      const promise = requestFn().finally(() => {
        pendingRequests.delete(key);
      });
      
      pendingRequests.set(key, promise);
      return promise;
    };
  },
  
  // Request caching
  createRequestCache: (ttl: number = 5 * 60 * 1000) => {
    const cache = new Map<string, { data: any; timestamp: number }>();
    
    return <T>(key: string, requestFn: () => Promise<T>): Promise<T> => {
      const cached = cache.get(key);
      
      if (cached && Date.now() - cached.timestamp < ttl) {
        return Promise.resolve(cached.data);
      }
      
      return requestFn().then(data => {
        cache.set(key, { data, timestamp: Date.now() });
        return data;
      });
    };
  },
  
  // Batch requests
  createRequestBatcher: <T>(batchSize: number = 10, delay: number = 100) => {
    const queue: Array<{ key: string; requestFn: () => Promise<T>; resolve: (value: T) => void; reject: (error: any) => void }> = [];
    let timeout: NodeJS.Timeout | null = null;
    
    const processBatch = async () => {
      if (queue?.length === 0) return;
      
      const batch = queue.splice(0, batchSize);
      const promises = batch?.map(({ requestFn }) => requestFn());
      
      try {
        const results = await Promise.all(promises);
        batch?.forEach(({ resolve }, index) => resolve(results[index]));
      } catch (error) {
        batch?.forEach(({ reject }) => reject(error));
      }
      
      if (queue?.length > 0) {
        timeout = setTimeout(processBatch, delay);
      }
    };
    
    return (key: string, requestFn: () => Promise<T>): Promise<T> => {
      return new Promise((resolve, reject) => {
        queue.push({ key, requestFn, resolve, reject });
        
        if (timeout) {
          clearTimeout(timeout);
        }
        
        timeout = setTimeout(processBatch, delay);
      });
    };
  }
};

// Performance monitoring utilities
export const performanceMonitoring = {
  // Performance observer
  createPerformanceObserver: (callback: (entries: PerformanceEntry[]) => void) => {
    const observer = new PerformanceObserver(callback);
    observer.observe({ entryTypes: ['measure', 'navigation', 'resource'] });
    return observer;
  },
  
  // Measure performance
  measurePerformance: (name: string, fn: () => void) => {
    performance.mark(`${name}-start`);
    fn();
    performance.mark(`${name}-end`);
    performance.measure(name, `${name}-start`, `${name}-end`);
  },
  
  // Get performance metrics
  getPerformanceMetrics: () => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const paint = performance.getEntriesByType('paint');
    
    return {
      loadTime: navigation.loadEventEnd - navigation.loadEventStart,
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
      firstPaint: paint?.find(entry => entry.name === 'first-paint')?.startTime || 0,
      firstContentfulPaint: paint?.find(entry => entry.name === 'first-contentful-paint')?.startTime || 0,
      memory: (performance as any).memory ? {
        used: (performance as any).memory.usedJSHeapSize,
        total: (performance as any).memory.totalJSHeapSize,
        limit: (performance as any).memory.jsHeapSizeLimit
      } : null
    };
  }
};

// Export all optimization utilities
export const performanceOptimizer = {
  debounce,
  throttle,
  memoize,
  useVirtualScrolling,
  useLazyLoading,
  bundleOptimization,
  memoryOptimization,
  renderingOptimization,
  networkOptimization,
  performanceMonitoring
};

export default performanceOptimizer;
