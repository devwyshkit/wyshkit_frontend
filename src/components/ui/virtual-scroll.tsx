import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { cn } from '@/lib/utils';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Virtual Scroll Component - Performance optimization for large lists
// Following React Window patterns with mobile-first optimization

interface VirtualScrollProps {
  items: any[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: any, index: number) => React.ReactNode;
  className?: string;
  overscan?: number;
  onScroll?: (scrollTop: number) => void;
  loading?: boolean;
  loadingComponent?: React.ReactNode;
  emptyComponent?: React.ReactNode;
}

export const VirtualScroll = ({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  className,
  overscan = 5,
  onScroll,
  loading = false,
  loadingComponent,
  emptyComponent
}: VirtualScrollProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate visible range
  const visibleRange = useMemo(() => {
    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const endIndex = Math.min(
      items?.length - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    );
    return { startIndex, endIndex };
  }, [scrollTop, itemHeight, containerHeight, items?.length, overscan]);

  // Get visible items
  const visibleItems = useMemo(() => {
    const { startIndex, endIndex } = visibleRange;
    return items?.slice(startIndex, endIndex + 1).map((item, index) => ({
      item,
      index: startIndex + index
    }));
  }, [items, visibleRange]);

  // Handle scroll
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const newScrollTop = e.currentTarget.scrollTop;
    setScrollTop(newScrollTop);
    onScroll?.(newScrollTop);
  }, [onScroll]);

  // Scroll to specific item
  const scrollToItem = useCallback((index: number) => {
    if (containerRef.current) {
      const scrollTop = index * itemHeight;
      containerRef.current.scrollTop = scrollTop;
    }
  }, [itemHeight]);

  // Scroll to top
  const scrollToTop = useCallback(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, []);

  // Expose methods via ref
  React.useImperativeHandle(containerRef, () => ({
    scrollToItem,
    scrollToTop,
    scrollTop: containerRef.current?.scrollTop || 0
  }));

  if (loading) {
    return (
      <div className={cn("flex items-center justify-center", className)} style={{ height: containerHeight }}>
        {loadingComponent || (
          <div className="flex flex-col items-center gap-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="text-sm text-muted-foreground">Loading...</p>
          </div>
        )}
      </div>
    );
  }

  if (items?.length === 0) {
    return (
      <div className={cn("flex items-center justify-center", className)} style={{ height: containerHeight }}>
        {emptyComponent || (
          <div className="text-center text-muted-foreground">
            <p className="text-sm">No items found</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn("overflow-auto", className)}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      {/* Total height spacer */}
      <div style={{ height: items?.length * itemHeight, position: 'relative' }}>
        {/* Visible items */}
        {visibleItems?.map(({ item, index }) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: index * itemHeight,
              left: 0,
              right: 0,
              height: itemHeight
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
};

// Hook for virtual scroll with infinite loading
export const useVirtualScroll = (
  items: any[],
  itemHeight: number,
  containerHeight: number,
  options: {
    threshold?: number;
    onLoadMore?: () => void;
    hasMore?: boolean;
    loading?: boolean;
  } = {}
) => {
  const { threshold = 100, onLoadMore, hasMore = false, loading = false } = options;
  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = useCallback((newScrollTop: number) => {
    setScrollTop(newScrollTop);
    
    // Check if we need to load more
    if (onLoadMore && hasMore && !loading) {
      const scrollBottom = newScrollTop + containerHeight;
      const totalHeight = items?.length * itemHeight;
      
      if (scrollBottom >= totalHeight - threshold) {
        onLoadMore();
      }
    }
  }, [items?.length, itemHeight, containerHeight, threshold, onLoadMore, hasMore, loading]);

  return {
    scrollTop,
    handleScroll,
    isNearBottom: scrollTop + containerHeight >= (items?.length * itemHeight) - threshold
  };
};

// Virtual Grid Component for product grids
interface VirtualGridProps {
  items: any[];
  itemHeight: number;
  itemWidth: number;
  containerHeight: number;
  containerWidth: number;
  renderItem: (item: any, index: number) => React.ReactNode;
  className?: string;
  gap?: number;
  overscan?: number;
}

export const VirtualGrid = ({
  items,
  itemHeight,
  itemWidth,
  containerHeight,
  containerWidth,
  renderItem,
  className,
  gap = 16,
  overscan = 5
}: VirtualGridProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate grid dimensions
  const gridDimensions = useMemo(() => {
    const itemsPerRow = Math.floor((containerWidth + gap) / (itemWidth + gap));
    const totalRows = Math.ceil(items?.length / itemsPerRow);
    const rowHeight = itemHeight + gap;
    
    return {
      itemsPerRow,
      totalRows,
      rowHeight,
      totalHeight: totalRows * rowHeight
    };
  }, [items?.length, itemWidth, itemHeight, gap, containerWidth]);

  // Calculate visible range
  const visibleRange = useMemo(() => {
    const startRow = Math.max(0, Math.floor(scrollTop / gridDimensions.rowHeight) - overscan);
    const endRow = Math.min(
      gridDimensions.totalRows - 1,
      Math.ceil((scrollTop + containerHeight) / gridDimensions.rowHeight) + overscan
    );
    
    return { startRow, endRow };
  }, [scrollTop, gridDimensions.rowHeight, containerHeight, overscan, gridDimensions.totalRows]);

  // Get visible items
  const visibleItems = useMemo(() => {
    const { startRow, endRow } = visibleRange;
    const items: Array<{ item: any; index: number; row: number; col: number }> = [];
    
    for (let row = startRow; row <= endRow; row++) {
      for (let col = 0; col < gridDimensions.itemsPerRow; col++) {
        const index = row * gridDimensions.itemsPerRow + col;
        if (index < items?.length) {
          items.push({
            item: items[index],
            index,
            row,
            col
          });
        }
      }
    }
    
    return items;
  }, [visibleRange, gridDimensions.itemsPerRow, items]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-auto", className)}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: gridDimensions.totalHeight, position: 'relative' }}>
        {visibleItems?.map(({ item, index, row, col }) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: row * gridDimensions.rowHeight,
              left: col * (itemWidth + gap),
              width: itemWidth,
              height: itemHeight
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
};
