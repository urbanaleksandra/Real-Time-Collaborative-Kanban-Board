// src/hooks/useDragAndDrop.ts
// TODO: Implement drag and drop from scratch (no library)

import { useRef, useState, useCallback } from 'react';
import { Column, DragState } from '../types';

interface UseDragAndDropOptions {
  onDrop: (taskId: string, toColumn: Column, toIndex: number) => void;
}

interface UseDragAndDropReturn {
  dragState: DragState;
  getDragHandleProps: (taskId: string, column: Column, index: number) => React.HTMLAttributes<HTMLElement>;
  getDropZoneProps: (column: Column, index: number) => React.HTMLAttributes<HTMLElement>;
  isDragging: (taskId: string) => boolean;
  isOver: (column: Column, index: number) => boolean;
}

export function useDragAndDrop({ onDrop }: UseDragAndDropOptions): UseDragAndDropReturn {
  const [dragState, setDragState] = useState<DragState>({
    draggingId: null,
    sourceColumn: null,
    sourceIndex: null,
    overColumn: null,
    overIndex: null,
  });

  // TODO: Track pointer position via ref to compute which drop zone is active
  const pointerRef = useRef({ x: 0, y: 0 });

  // TODO: Implement getDragHandleProps
  // Should attach onMouseDown / onTouchStart listeners
  // On drag start: set draggingId, sourceColumn, sourceIndex in state
  // On drag move: update overColumn, overIndex based on pointer position
  // On drag end: call onDrop if drop target is valid, then reset state
  const getDragHandleProps = useCallback(
    (taskId: string, column: Column, index: number): React.HTMLAttributes<HTMLElement> => {
      // TODO
      return {};
    },
    []
  );

  // TODO: Implement getDropZoneProps
  // Should mark the element as a potential drop target
  // On pointer enter: update overColumn, overIndex
  const getDropZoneProps = useCallback(
    (column: Column, index: number): React.HTMLAttributes<HTMLElement> => {
      // TODO
      return {};
    },
    []
  );

  const isDragging = useCallback(
    (taskId: string) => dragState.draggingId === taskId,
    [dragState.draggingId]
  );

  const isOver = useCallback(
    (column: Column, index: number) =>
      dragState.overColumn === column && dragState.overIndex === index,
    [dragState.overColumn, dragState.overIndex]
  );

  return { dragState, getDragHandleProps, getDropZoneProps, isDragging, isOver };
}
