// src/__tests__/useVirtualScroll.test.ts
import { renderHook, act } from '@testing-library/react';
import { useVirtualScroll } from '../hooks/useVirtualScroll';

describe('useVirtualScroll', () => {
  const OPTIONS = {
    itemCount: 100,
    itemHeight: 80,
    containerHeight: 400,
    overscan: 3,
  };

  test('innerHeight equals itemCount * itemHeight', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    expect(result.current.innerHeight).toBe(100 * 80);
  });

  test('initial visibleRange starts at 0', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    expect(result.current.visibleRange.start).toBe(0);
  });

  test('initial visible range covers viewport + overscan', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    // containerHeight=400, itemHeight=80 → 5 visible + 3 overscan below
    expect(result.current.visibleRange.end).toBe(7); // 5 visible + 3 overscan - 1 (0-indexed)
  });

  test('visibleRange updates after scroll', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));

    act(() => {
      // Simulate scrolling 400px (5 rows)
      const event = { currentTarget: { scrollTop: 400 } } as unknown as React.UIEvent<HTMLElement>;
      result.current.containerProps.onScroll!(event);
    });

    // start = max(0, floor(400/80) - 3) = max(0, 5-3) = 2
    expect(result.current.visibleRange.start).toBe(2);
  });

  test('visibleRange end does not exceed itemCount - 1', () => {
    const { result } = renderHook(() =>
      useVirtualScroll({ ...OPTIONS, itemCount: 5 })
    );
    expect(result.current.visibleRange.end).toBe(4);
  });

  test('visibleRange start does not go below 0', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    act(() => {
      const event = { currentTarget: { scrollTop: 0 } } as unknown as React.UIEvent<HTMLElement>;
      result.current.containerProps.onScroll!(event);
    });
    expect(result.current.visibleRange.start).toBeGreaterThanOrEqual(0);
  });

  test('getItemStyle returns correct top position', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    expect(result.current.getItemStyle(0)).toMatchObject({ top: 0, height: 80 });
    expect(result.current.getItemStyle(5)).toMatchObject({ top: 400, height: 80 });
    expect(result.current.getItemStyle(10)).toMatchObject({ top: 800, height: 80 });
  });

  test('getItemStyle includes position: absolute', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    expect(result.current.getItemStyle(0).position).toBe('absolute');
  });

  test('renders correct number of items for viewport', () => {
    const { result } = renderHook(() => useVirtualScroll({ ...OPTIONS, overscan: 0 }));
    const { start, end } = result.current.visibleRange;
    // 400px / 80px = 5 items visible
    expect(end - start + 1).toBe(5);
  });

  test('containerProps includes overflow-y auto style', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    expect(result.current.containerProps.style?.overflowY).toBe('auto');
  });

  test('containerProps includes container height', () => {
    const { result } = renderHook(() => useVirtualScroll(OPTIONS));
    expect(result.current.containerProps.style?.height).toBe(400);
  });
});
