// src/components/Column.tsx
// Virtualized column using react-window; TODO: add drag/drop support

import React, { memo, useCallback } from 'react';
import { FixedSizeList as List } from 'react-window';
import { Column as ColumnType, Task } from '../types';
import { TaskCard } from './TaskCard';

const ITEM_HEIGHT = 80;
const CONTAINER_HEIGHT = 400;
const LIST_WIDTH = 256;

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

  const rowRenderer = useCallback(
    ({ index, style }: { index: number; style: React.CSSProperties }) => {
      const taskId = filteredIds[index];
      const task = tasksMap[taskId];
      if (!task) return <div style={style} />;
      return (
        <div style={style}>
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
    },
    [filteredIds, tasksMap, columnId, searchQuery]
  );

  // TODO: Initialize useDragAndDrop here, passing onMoveTask as the onDrop callback
  // TODO: Add sort controls (asc/desc/none toggle button)

  return (
    <div style={{ width: 280, border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <h3 style={{ margin: 0 }}>{label} ({filteredIds.length})</h3>
      </div>

      <List
        height={CONTAINER_HEIGHT}
        itemCount={filteredIds.length}
        itemSize={ITEM_HEIGHT}
        width={LIST_WIDTH}
        style={{ overflowX: 'hidden' }}
      >
        {rowRenderer}
      </List>
    </div>
  );
});
