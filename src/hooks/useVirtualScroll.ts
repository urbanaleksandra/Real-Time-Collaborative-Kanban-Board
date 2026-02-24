// src/hooks/useVirtualScroll.ts
// TODO: Implement virtual scroll from scratch (no library)

import { useRef, useState, useCallback, useLayoutEffect } from 'react';

interface UseVirtualScrollOptions {
  itemCount: number;
  itemHeight: number;  // px, fixed height per item
  containerHeight: number;  // px, visible area height
  overscan?: number;  // extra items to render above/below visible area (default: 3)
}

interface UseVirtualScrollReturn {
  containerProps: React.HTMLAttributes<HTMLElement>;
  innerHeight: number;  // total scrollable height = itemCount * itemHeight
  visibleRange: { start: number; end: number };  // inclusive indices to render
  getItemStyle: (index: number) => React.CSSProperties;  // absolute positioning
}

export function useVirtualScroll({
  itemCount,
  itemHeight,
  containerHeight,
  overscan = 3,
}: UseVirtualScrollOptions): UseVirtualScrollReturn {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLElement | null>(null);

  // TODO: Calculate total inner height
  const innerHeight = 0; // TODO: itemCount * itemHeight

  // TODO: Calculate visible range based on scrollTop
  // start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)
  // end = Math.min(itemCount - 1, Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan)
  const visibleRange = { start: 0, end: 0 }; // TODO

  // TODO: Handle scroll events to update scrollTop
  const handleScroll = useCallback((e: React.UIEvent<HTMLElement>) => {
    // TODO
  }, []);

  // TODO: Return correct containerProps including ref, onScroll, style (overflow-y: auto, height: containerHeight)
  const containerProps: React.HTMLAttributes<HTMLElement> = {
    onScroll: handleScroll,
    style: {
      overflowY: 'auto',
      height: containerHeight,
      position: 'relative',
    },
  };

  // TODO: Return absolute positioning style for each item
  const getItemStyle = useCallback(
    (index: number): React.CSSProperties => {
      // TODO: position absolute, top: index * itemHeight, height: itemHeight, width: '100%'
      return {};
    },
    [itemHeight]
  );

  return { containerProps, innerHeight, visibleRange, getItemStyle };
}
