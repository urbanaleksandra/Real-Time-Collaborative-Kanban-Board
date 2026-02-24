// src/components/Column.tsx
// TODO: Implement virtualized column with drag/drop support

import React, { memo, useMemo } from 'react';
import { Column as ColumnType, Task } from '../types';
import { useVirtualScroll } from '../hooks/useVirtualScroll';
import { TaskCard } from './TaskCard';

const ITEM_HEIGHT = 80;
const CONTAINER_HEIGHT = 400;

interface ColumnProps {
  columnId: ColumnType;
  label: string;
  taskIds: string[];
  tasksMap: Record<string, Task>;
  searchQuery: string;
  onMoveTask: (taskId: string, toColumn: ColumnType, toIndex: number) => void;
  onSortChange: (direction: 'asc' | 'desc' | null) => void;
}

export const KanbanColumn = memo(function KanbanColumn({
  columnId,
  label,
  taskIds,
  tasksMap,
  searchQuery,
  onMoveTask,
  onSortChange,
}: ColumnProps) {
  // TODO: Filter taskIds by searchQuery (match task title)
  const filteredIds = taskIds; // TODO

  const { containerProps, innerHeight, visibleRange, getItemStyle } = useVirtualScroll({
    itemCount: filteredIds.length,
    itemHeight: ITEM_HEIGHT,
    containerHeight: CONTAINER_HEIGHT,
  });

  // TODO: Initialize useDragAndDrop here, passing onMoveTask as the onDrop callback

  return (
    <div style={{ width: 280, border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <h3 style={{ margin: 0 }}>{label} ({filteredIds.length})</h3>
        {/* TODO: Add sort controls (asc/desc/none toggle button) */}
      </div>

      {/* Virtual scroll container */}
      <div {...containerProps}>
        {/* Inner div to create scrollable space */}
        <div style={{ height: innerHeight, position: 'relative' }}>
          {/* TODO: render only items in visibleRange */}
          {filteredIds.slice(visibleRange.start, visibleRange.end + 1).map((taskId, i) => {
            const index = visibleRange.start + i;
            const task = tasksMap[taskId];

            return (
              <div key={taskId} style={getItemStyle(index)}>
                <TaskCard
                  task={task}
                  column={columnId}
                  index={index}
                  searchQuery={searchQuery}
                  // TODO: pass dragHandleProps, dropZoneProps, isDragging, isOver from useDragAndDrop
                  dragHandleProps={{}}
                  dropZoneProps={{}}
                  isDragging={false}
                  isOver={false}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
