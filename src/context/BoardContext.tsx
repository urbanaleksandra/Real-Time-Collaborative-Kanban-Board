// src/context/BoardContext.tsx
// TODO: Implement the reducer and context

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { BoardState, Column, Task } from '../types';

// ─── Action Types ────────────────────────────────────────────────────────────

export type BoardAction =
  | { type: 'MOVE_TASK'; taskId: string; toColumn: Column; toIndex: number }
  | { type: 'MOVE_TASK_OPTIMISTIC_ROLLBACK'; snapshot: Pick<BoardState, 'tasks' | 'columns'> }
  | { type: 'SET_SEARCH'; query: string }
  | { type: 'SET_SORT'; column: Column; direction: 'asc' | 'desc' | null }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'LOAD_TASKS'; tasks: Task[] };

// ─── Initial State ────────────────────────────────────────────────────────────

export const initialState: BoardState = {
  tasks: {},
  columns: {
    'todo': [],
    'in-progress': [],
    'done': [],
  },
  history: [],
  historyIndex: -1,
  searchQuery: '',
  sortConfig: {
    'todo': null,
    'in-progress': null,
    'done': null,
  },
};

// ─── Reducer ──────────────────────────────────────────────────────────────────

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case 'LOAD_TASKS': {
      // TODO: Build tasks record and columns from flat task array
      // Hint: group by task.column, sort by task.order within each group
      throw new Error('Not implemented');
    }

    case 'MOVE_TASK': {
      // TODO: Move task from its current column to toColumn at toIndex
      // Push current state snapshot to history (trim future if historyIndex < history.length - 1)
      // Max history size: 20
      throw new Error('Not implemented');
    }

    case 'MOVE_TASK_OPTIMISTIC_ROLLBACK': {
      // TODO: Restore tasks and columns from snapshot
      throw new Error('Not implemented');
    }

    case 'SET_SEARCH': {
      // TODO: Update searchQuery
      throw new Error('Not implemented');
    }

    case 'SET_SORT': {
      // TODO: Update sortConfig for given column
      // Reorder columns[column] by priority when direction is set, restore original order when null
      throw new Error('Not implemented');
    }

    case 'UNDO': {
      // TODO: Move historyIndex back by 1, restore that snapshot
      throw new Error('Not implemented');
    }

    case 'REDO': {
      // TODO: Move historyIndex forward by 1, restore that snapshot
      throw new Error('Not implemented');
    }

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface BoardContextValue {
  state: BoardState;
  dispatch: React.Dispatch<BoardAction>;
}

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(boardReducer, initialState);

  return (
    <BoardContext.Provider value={{ state, dispatch }}>
      {children}
    </BoardContext.Provider>
  );
}

export function useBoardContext() {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error('useBoardContext must be used within BoardProvider');
  return ctx;
}
