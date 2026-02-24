import React from 'react';
import { useBoardContext } from './context/BoardContext';
import { KanbanColumn } from './components/Column';
import type { Column } from './types';

const COLUMNS: { id: Column; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
];

export default function App() {
  const { state, dispatch } = useBoardContext();

  const handleMoveTask = (taskId: string, toColumn: Column, toIndex: number) => {
    dispatch({ type: 'MOVE_TASK', taskId, toColumn, toIndex });
  };

  const handleSortChange = (column: Column) => (direction: 'asc' | 'desc' | null) => {
    dispatch({ type: 'SET_SORT', column, direction });
  };

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ marginTop: 0 }}>Kanban Board</h1>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {COLUMNS.map(({ id, label }) => (
          <KanbanColumn
            key={id}
            columnId={id}
            label={label}
            taskIds={state.columns[id]}
            tasksMap={state.tasks}
            searchQuery={state.searchQuery}
            onMoveTask={handleMoveTask}
            onSortChange={handleSortChange(id)}
          />
        ))}
      </div>
    </div>
  );
}
