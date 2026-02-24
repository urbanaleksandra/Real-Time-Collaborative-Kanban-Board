// src/components/TaskCard.tsx
// TODO: Implement task card with drag handle and priority badge

import React, { memo } from 'react';
import { Task, Column } from '../types';

interface TaskCardProps {
  task: Task;
  column: Column;
  index: number;
  searchQuery: string;
  dragHandleProps: React.HTMLAttributes<HTMLElement>;
  dropZoneProps: React.HTMLAttributes<HTMLElement>;
  isDragging: boolean;
  isOver: boolean;
}

// TODO: Implement highlightText — wraps matched substrings in <mark> tags
function highlightText(text: string, query: string): React.ReactNode {
  // TODO
  return text;
}

const PRIORITY_COLORS: Record<Task['priority'], string> = {
  low: '#4caf50',
  medium: '#ff9800',
  high: '#f44336',
  critical: '#9c27b0',
};

export const TaskCard = memo(function TaskCard({
  task,
  column,
  index,
  searchQuery,
  dragHandleProps,
  dropZoneProps,
  isDragging,
  isOver,
}: TaskCardProps) {
  // TODO: Render the card
  // - Apply isDragging styles (opacity, shadow)
  // - Apply isOver styles (border highlight for drop indicator)
  // - Show priority badge with color from PRIORITY_COLORS
  // - Use highlightText for the task title
  // - Attach dragHandleProps to the drag handle icon/area
  // - Attach dropZoneProps to the card wrapper

  return (
    <div
      {...dropZoneProps}
      style={{
        height: 80,
        boxSizing: 'border-box',
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: 4,
        background: isDragging ? '#e3f2fd' : '#fff',
        opacity: isDragging ? 0.5 : 1,
        // TODO: add isOver indicator styles
      }}
    >
      {/* TODO: drag handle */}
      <span {...dragHandleProps} style={{ cursor: 'grab', marginRight: 8 }}>⠿</span>

      {/* TODO: priority badge */}
      <span style={{ background: PRIORITY_COLORS[task.priority], color: '#fff', borderRadius: 4, padding: '2px 6px', fontSize: 11 }}>
        {task.priority}
      </span>

      {/* TODO: highlighted title */}
      <p style={{ margin: '4px 0 0', fontWeight: 500 }}>
        {highlightText(task.title, searchQuery)}
      </p>
    </div>
  );
});
