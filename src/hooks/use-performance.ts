import { useEffect, useRef, useCallback, useState } from 'react';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Performance Optimization Hook - Mobile-first performance monitoring
// Following modern web performance best practices

interface PerformanceMetrics {
  fcp?: number; // First Contentful Paint
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  ttfb?: number; // Time to First Byte
  loadTime?: number; // Page Load Time
}

interface UsePerformanceOptions {
  enableMonitoring?: boolean;
  onMetricsUpdate?: (metrics: PerformanceMetrics) => void;
  reportInterval?: number;
  enableWebVitals?: boolean;
}

export const usePerformance = (options: UsePerformanceOptions = {}) => {
  const {
    enableMonitoring = true,
    onMetricsUpdate,
    reportInterval = 5000,
    enableWebVitals = true
  } = options;

  const [metrics, setMetrics] = useState<PerformanceMetrics>({});
  const [isSlowConnection, setIsSlowConnection] = useState(false);
  const [isLowEndDevice, setIsLowEndDevice] = useState(false);
  
  const observerRef = useRef<PerformanceObserver | null>(null);
  const reportTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Detect slow connection
  const detectConnectionSpeed = useCallback(() => {
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      const slowConnections = ['slow-2g', '2g', '3g'];
      setIsSlowConnection(slowConnections.includes(connection.effectiveType));
    }
  }, []);

  // Detect low-end device
  const detectLowEndDevice = useCallback(() => {
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;
    const deviceMemory = (navigator as any).deviceMemory || 4;
    
    setIsLowEndDevice(
      hardwareConcurrency <= 2 || 
      deviceMemory <= 2 ||
      /Android.*Chrome\/[.0-9]* (?!.*Mobile)/.test(navigator.userAgent)
    );
  }, []);

  // Get Web Vitals metrics
  const getWebVitals = useCallback(() => {
    if (!enableWebVitals || !('PerformanceObserver' in window)) {
      return;
    }

    try {
      // First Contentful Paint
      const fcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const fcp = entries[entries?.length - 1]?.startTime;
        if (fcp) {
          setMetrics(prev => ({ ...prev, fcp }));
        }
      });
      fcpObserver.observe({ entryTypes: ['paint'] });

      // Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lcp = entries[entries?.length - 1]?.startTime;
        if (lcp) {
          setMetrics(prev => ({ ...prev, lcp }));
        }
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const fid = entries[0]?.processingStart - entries[0]?.startTime;
        if (fid) {
          setMetrics(prev => ({ ...prev, fid }));
        }
      });
      fidObserver.observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        const entries = list.getEntries();
        entries?.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        if (clsValue > 0) {
          setMetrics(prev => ({ ...prev, cls: clsValue }));
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      // Store observers for cleanup
      observerRef.current = fcpObserver;

    } catch (error) {
      console.warn('Web Vitals monitoring not supported:', error);
    }
  }, [enableWebVitals]);

  // Get basic performance metrics
  const getBasicMetrics = useCallback(() => {
    if (!('performance' in window)) {
      return;
    }

    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigation) {
      const ttfb = navigation.responseStart - navigation.requestStart;
      const loadTime = navigation.loadEventEnd - navigation.navigationStart;
      
      setMetrics(prev => ({
        ...prev,
        ttfb,
        loadTime
      }));
    }
  }, []);

  // Report metrics
  const reportMetrics = useCallback(() => {
    if (onMetricsUpdate) {
      onMetricsUpdate(metrics);
    }
  }, [metrics, onMetricsUpdate]);

  // Optimize for slow connections
  const optimizeForSlowConnection = useCallback(() => {
    if (!isSlowConnection) return;

    // Reduce image quality
    const images = document.querySelectorAll('img');
    images?.forEach(img => {
      if (!img.hasAttribute('data-optimized')) {
        img.setAttribute('data-optimized', 'true');
        img.loading = 'lazy';
        img.decoding = 'async';
      }
    });

    // Defer non-critical scripts
    const scripts = document.querySelectorAll('script[data-defer]');
    scripts?.forEach(script => {
      if (!script.hasAttribute('data-loaded')) {
        script.setAttribute('data-loaded', 'true');
        // Defer script loading logic here
      }
    });
  }, [isSlowConnection]);

  // Optimize for low-end devices
  const optimizeForLowEndDevice = useCallback(() => {
    if (!isLowEndDevice) return;

    // Reduce animation complexity
    document.documentElement.style.setProperty('--animation-duration', '0.2s');
    
    // Disable complex effects
    const elements = document.querySelectorAll('[data-reduce-motion]');
    elements?.forEach(el => {
      (el as HTMLElement).style.animation = 'none';
      (el as HTMLElement).style.transition = 'none';
    });
  }, [isLowEndDevice]);

  // Initialize performance monitoring
  useEffect(() => {
    if (!enableMonitoring) return;

    detectConnectionSpeed();
    detectLowEndDevice();
    getWebVitals();
    getBasicMetrics();

    // Set up periodic reporting
    if (reportInterval > 0) {
      reportTimeoutRef.current = setTimeout(() => {
        reportMetrics();
      }, reportInterval);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      if (reportTimeoutRef.current) {
        clearTimeout(reportTimeoutRef.current);
      }
    };
  }, [enableMonitoring, detectConnectionSpeed, detectLowEndDevice, getWebVitals, getBasicMetrics, reportMetrics, reportInterval]);

  // Apply optimizations when conditions change
  useEffect(() => {
    optimizeForSlowConnection();
  }, [optimizeForSlowConnection]);

  useEffect(() => {
    optimizeForLowEndDevice();
  }, [optimizeForLowEndDevice]);

  // Performance optimization utilities
  const preloadResource = useCallback((url: string, type: 'script' | 'style' | 'image' | 'font') => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = url;
    link.as = type;
    document.head.appendChild(link);
  }, []);

  const prefetchResource = useCallback((url: string) => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  }, []);

  const optimizeImages = useCallback(() => {
    const images = document.querySelectorAll('img:not([data-optimized])');
    images?.forEach(img => {
      img.setAttribute('data-optimized', 'true');
      img.loading = 'lazy';
      img.decoding = 'async';
      
      // Add responsive images if not present
      if (!img.srcset && !img.sizes) {
        const src = img.src;
        if (src) {
          img.srcset = `${src} 1x, ${src?.replace(/\.(jpg|jpeg|png|webp)/, '@2x.$1')} 2x`;
          img.sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw';
        }
      }
    });
  }, []);

  const debounceScroll = useCallback((callback: () => void, delay: number = 100) => {
    let timeoutId: NodeJS.Timeout;
    return () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(callback, delay);
    };
  }, []);

  const throttleResize = useCallback((callback: () => void, delay: number = 250) => {
    let timeoutId: NodeJS.Timeout;
    return () => {
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          callback();
          timeoutId = null as any;
        }, delay);
      }
    };
  }, []);

  return {
    metrics,
    isSlowConnection,
    isLowEndDevice,
    preloadResource,
    prefetchResource,
    optimizeImages,
    debounceScroll,
    throttleResize,
    reportMetrics
  };
};

// Hook for image lazy loading optimization
export const useLazyLoading = (options: {
  rootMargin?: string;
  threshold?: number;
  enableIntersectionObserver?: boolean;
} = {}) => {
  const {
    rootMargin = '50px',
    threshold = 0.1,
    enableIntersectionObserver = true
  } = options;

  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!enableIntersectionObserver || !elementRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      {
        rootMargin,
        threshold
      }
    );

    observer.observe(elementRef.current);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin, threshold, enableIntersectionObserver]);

  return {
    elementRef,
    isIntersecting
  };
};

// Hook for virtual scrolling performance
export const useVirtualScrolling = (options: {
  itemHeight: number;
  containerHeight: number;
  itemCount: number;
  overscan?: number;
}) => {
  const { itemHeight, containerHeight, itemCount, overscan = 5 } = options;
  const [scrollTop, setScrollTop] = useState(0);

  const visibleRange = {
    startIndex: Math.max(0, Math.floor(scrollTop / itemHeight) - overscan),
    endIndex: Math.min(
      itemCount - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    )
  };

  const totalHeight = itemCount * itemHeight;

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return {
    visibleRange,
    totalHeight,
    handleScroll
  };
};