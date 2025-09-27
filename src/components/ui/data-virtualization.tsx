import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { FixedSizeList as List, VariableSizeList } from "react-window";
import { Card, CardContent } from "./card";
import { LoadingSpinner } from "./loading-spinner";
import { cn } from "@/lib/utils";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface VirtualizedListProps<T> {
  items: T[];
  height: number;
  itemHeight?: number;
  itemRenderer: (props: { index: number; style: React.CSSProperties; data: T }) => React.ReactNode;
  className?: string;
  overscan?: number;
  onScroll?: (scrollOffset: number) => void;
}

export function VirtualizedList<T>({
  items,
  height,
  itemHeight = 60,
  itemRenderer,
  className,
  overscan = 5,
  onScroll
}: VirtualizedListProps<T>) {
  const listRef = useRef<List>(null);

  const handleScroll = useCallback(({ scrollOffset }: { scrollOffset: number }) => {
    onScroll?.(scrollOffset);
  }, [onScroll]);

  return (
    <div className={cn("w-full", className)}>
      <List
        ref={listRef}
        height={height}
        itemCount={items?.length}
        itemSize={itemHeight}
        itemData={items}
        overscanCount={overscan}
        onScroll={handleScroll}
      >
        {({ index, style, data }) => (
          <div style={style}>
            {itemRenderer({ index, style, data: data[index] })}
          </div>
        )}
      </List>
    </div>
  );
}

interface VirtualizedTableProps<T> {
  data: T[];
  columns: Array<{
    key: string;
    label: string;
    width: number;
    render: (item: T, index: number) => React.ReactNode;
  }>;
  height: number;
  rowHeight?: number;
  className?: string;
  onRowClick?: (item: T, index: number) => void;
}

export function VirtualizedTable<T>({
  data,
  columns,
  height,
  rowHeight = 50,
  className,
  onRowClick
}: VirtualizedTableProps<T>) {
  const totalWidth = useMemo(() => 
    columns?.reduce((sum, col) => sum + col.width, 0), 
    [columns]
  );

  const Row = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const item = data[index];
    
    return (
      <div
        style={style}
        className={cn(
          "flex items-center border-b border-border hover:bg-muted/50 cursor-pointer",
          className
        )}
        onClick={() => onRowClick?.(item, index)}
      >
        {columns?.map((column) => (
          <div
            key={column.key}
            className="px-4 py-2 flex-shrink-0"
            style={{ width: column.width }}
          >
            {column.render(item, index)}
          </div>
        ))}
      </div>
    );
  }, [data, columns, onRowClick, className]);

  return (
    <div className="w-full border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center bg-muted/50 border-b border-border">
        {columns?.map((column) => (
          <div
            key={column.key}
            className="px-4 py-3 font-medium text-sm text-muted-foreground flex-shrink-0"
            style={{ width: column.width }}
          >
            {column.label}
          </div>
        ))}
      </div>
      
      {/* Virtualized Body */}
      <List
        height={height - 50} // Subtract header height
        itemCount={data?.length}
        itemSize={rowHeight}
        width={totalWidth}
      >
        {Row}
      </List>
    </div>
  );
}

interface VirtualizedGridProps<T> {
  items: T[];
  itemRenderer: (item: T, index: number) => React.ReactNode;
  height: number;
  itemWidth: number;
  itemHeight: number;
  gap?: number;
  className?: string;
}

export function VirtualizedGrid<T>({
  items,
  itemRenderer,
  height,
  itemWidth,
  itemHeight,
  gap = 16,
  className
}: VirtualizedGridProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const itemsPerRow = useMemo(() => {
    if (containerWidth === 0) return 1;
    return Math.floor((containerWidth + gap) / (itemWidth + gap));
  }, [containerWidth, itemWidth, gap]);

  const rowCount = useMemo(() => 
    Math.ceil(items?.length / itemsPerRow), 
    [items?.length, itemsPerRow]
  );

  const Row = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const startIndex = index * itemsPerRow;
    const endIndex = Math.min(startIndex + itemsPerRow, items?.length);
    const rowItems = items?.slice(startIndex, endIndex);

    return (
      <div style={style} className="flex gap-4">
        {rowItems?.map((item, itemIndex) => (
          <div
            key={startIndex + itemIndex}
            style={{ width: itemWidth, height: itemHeight }}
            className="flex-shrink-0"
          >
            {itemRenderer(item, startIndex + itemIndex)}
          </div>
        ))}
      </div>
    );
  }, [items, itemsPerRow, itemWidth, itemHeight, itemRenderer]);

  return (
    <div ref={containerRef} className={cn("w-full", className)}>
      <List
        height={height}
        itemCount={rowCount}
        itemSize={itemHeight + gap}
        width={containerWidth}
      >
        {Row}
      </List>
    </div>
  );
}

// Infinite scroll hook
interface UseInfiniteScrollProps {
  hasNextPage: boolean;
  isFetching: boolean;
  fetchNextPage: () => void;
  threshold?: number;
}

export function useInfiniteScroll({
  hasNextPage,
  isFetching,
  fetchNextPage,
  threshold = 100
}: UseInfiniteScrollProps) {
  const [isNearBottom, setIsNearBottom] = useState(false);

  const handleScroll = useCallback((scrollOffset: number, scrollHeight: number, clientHeight: number) => {
    const distanceFromBottom = scrollHeight - scrollOffset - clientHeight;
    const nearBottom = distanceFromBottom < threshold;
    
    setIsNearBottom(nearBottom);
    
    if (nearBottom && hasNextPage && !isFetching) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetching, fetchNextPage, threshold]);

  return { handleScroll, isNearBottom };
}

// Virtualized data table with infinite scroll
interface VirtualizedDataTableProps<T> {
  data: T[];
  columns: Array<{
    key: string;
    label: string;
    width: number;
    render: (item: T, index: number) => React.ReactNode;
  }>;
  height: number;
  rowHeight?: number;
  hasNextPage?: boolean;
  isFetching?: boolean;
  onLoadMore?: () => void;
  className?: string;
}

export function VirtualizedDataTable<T>({
  data,
  columns,
  height,
  rowHeight = 50,
  hasNextPage = false,
  isFetching = false,
  onLoadMore,
  className
}: VirtualizedDataTableProps<T>) {
  const { handleScroll } = useInfiniteScroll({
    hasNextPage,
    isFetching,
    fetchNextPage: onLoadMore || (() => {}),
    threshold: 100
  });

  return (
    <div className={cn("w-full", className)}>
      <VirtualizedTable
        data={data}
        columns={columns}
        height={height}
        rowHeight={rowHeight}
        onScroll={handleScroll}
      />
      
      {/* Loading indicator for infinite scroll */}
      {isFetching && (
        <div className="flex justify-center py-4">
          <LoadingSpinner size="md" />
        </div>
      )}
    </div>
  );
}

// Performance metrics hook
export function usePerformanceMetrics(componentName: string) {
  const [metrics, setMetrics] = useState({
    renderTime: 0,
    memoryUsage: 0,
    renderCount: 0
  });

  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      setMetrics(prev => ({
        renderTime,
        memoryUsage: (performance as any).memory?.usedJSHeapSize || 0,
        renderCount: prev.renderCount + 1
      }));
    };
  });

  return metrics;
}
