import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { Button } from "./button";
import { Badge } from "./badge";
import { RefreshCw, Database, Trash2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Cache interface
interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
  key: string;
}

// Cache manager class
class CacheManager {
  private cache = new Map<string, CacheItem<any>>();
  private maxSize = 100; // Maximum number of items in cache
  private defaultTTL = 5 * 60 * 1000; // 5 minutes default TTL

  set<T>(key: string, data: T, ttl?: number): void {
    // Remove oldest items if cache is full
    if (this.cache.size >= this.maxSize) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.defaultTTL,
      key
    });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }

    // Check if item has expired
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  has(key: string): boolean {
    const item = this.cache.get(key);
    if (!item) return false;
    
    // Check if item has expired
    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }

  getStats() {
    const now = Date.now();
    let expiredCount = 0;
    
    for (const [key, item] of this.cache.entries()) {
      if (now - item.timestamp > item.ttl) {
        expiredCount++;
      }
    }

    return {
      totalItems: this.cache.size,
      expiredItems: expiredCount,
      validItems: this.cache.size - expiredCount
    };
  }
}

// Global cache instance
const globalCache = new CacheManager();

// Cache hook
export function useCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: {
    ttl?: number;
    enabled?: boolean;
    refetchOnMount?: boolean;
  } = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [lastFetch, setLastFetch] = useState<number | null>(null);

  const {
    ttl = 5 * 60 * 1000, // 5 minutes
    enabled = true,
    refetchOnMount = false
  } = options;

  const fetchData = useCallback(async () => {
    if (!enabled) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await fetcher();
      setData(result);
      setLastFetch(Date.now());
      globalCache.set(key, result, ttl);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  }, [key, fetcher, ttl, enabled]);

  const refetch = useCallback(() => {
    globalCache.delete(key);
    fetchData();
  }, [key, fetchData]);

  useEffect(() => {
    // Check cache first
    const cachedData = globalCache.get<T>(key);
    
    if (cachedData && !refetchOnMount) {
      setData(cachedData);
      setLastFetch(globalCache.get(key)?.timestamp || null);
    } else {
      fetchData();
    }
  }, [key, fetchData, refetchOnMount]);

  return {
    data,
    isLoading,
    error,
    refetch,
    lastFetch,
    isCached: globalCache.has(key)
  };
}

// Cache status component
interface CacheStatusProps {
  className?: string;
}

export function CacheStatus({ className }: CacheStatusProps) {
  const [stats, setStats] = useState(globalCache.getStats());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshStats = useCallback(() => {
    setIsRefreshing(true);
    setStats(globalCache.getStats());
    setTimeout(() => setIsRefreshing(false), 500);
  }, []);

  const clearCache = useCallback(() => {
    globalCache.clear();
    refreshStats();
  }, [refreshStats]);

  useEffect(() => {
    const interval = setInterval(refreshStats, 1000);
    return () => clearInterval(interval);
  }, [refreshStats]);

  return (
    <Card className={cn("border-2", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Database className="h-5 w-5" />
            Cache Status
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={refreshStats}
              disabled={isRefreshing}
            >
              <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clearCache}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{stats.totalItems}</div>
            <div className="text-xs text-muted-foreground">Total Items</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{stats.validItems}</div>
            <div className="text-xs text-muted-foreground">Valid Items</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{stats.expiredItems}</div>
            <div className="text-xs text-muted-foreground">Expired Items</div>
          </div>
        </div>
        
        <div className="mt-4 flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

// Memoized component wrapper
interface MemoizedComponentProps {
  children: React.ReactNode;
  dependencies: any[];
  className?: string;
}

export function MemoizedComponent({ children, dependencies, className }: MemoizedComponentProps) {
  return useMemo(() => (
    <div className={className}>
      {children}
    </div>
  ), dependencies);
}

// Debounced search hook
export function useDebouncedSearch<T>(
  searchFn: (query: string) => Promise<T[]>,
  delay: number = 300
) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const debouncedSearch = useCallback(
    debounce(async (searchQuery: string) => {
      if (!searchQuery?.trim()) {
        setResults([]);
        return;
      }

      setIsLoading(true);
      try {
        const searchResults = await searchFn(searchQuery);
        setResults(searchResults);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, delay),
    [searchFn, delay]
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  return {
    query,
    setQuery,
    results,
    isLoading
  };
}

// Debounce utility function
function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Cache invalidation hook
export function useCacheInvalidation() {
  const invalidate = useCallback((pattern?: string) => {
    if (pattern) {
      // Invalidate keys matching pattern
      for (const key of globalCache['cache'].keys()) {
        if (key.includes(pattern)) {
          globalCache.delete(key);
        }
      }
    } else {
      // Clear all cache
      globalCache.clear();
    }
  }, []);

  const invalidateByPrefix = useCallback((prefix: string) => {
    for (const key of globalCache['cache'].keys()) {
      if (key.startsWith(prefix)) {
        globalCache.delete(key);
      }
    }
  }, []);

  return {
    invalidate,
    invalidateByPrefix,
    clearAll: () => globalCache.clear()
  };
}

// Performance monitoring hook
export function usePerformanceMonitor(componentName: string) {
  const [metrics, setMetrics] = useState({
    renderTime: 0,
    memoryUsage: 0,
    cacheHits: 0,
    cacheMisses: 0
  });

  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      setMetrics(prev => ({
        ...prev,
        renderTime,
        memoryUsage: (performance as any).memory?.usedJSHeapSize || 0
      }));
    };
  });

  return metrics;
}
