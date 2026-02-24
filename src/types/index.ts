// src/types/index.ts

export type Priority = 'low' | 'medium' | 'high' | 'critical';

export type Column = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  column: Column;
  order: number;
  createdAt: string;
}

export interface BoardState {
  tasks: Record<string, Task>;
  columns: Record<Column, string[]>;
  history: HistoryEntry[];
  historyIndex: number;
  searchQuery: string;
  sortConfig: Record<Column, SortConfig | null>;
}

export interface HistoryEntry {
  tasks: Record<string, Task>;
  columns: Record<Column, string[]>;
}

export interface SortConfig {
  direction: 'asc' | 'desc';
}

export interface DragState {
  draggingId: string | null;
  sourceColumn: Column | null;
  sourceIndex: number | null;
  overColumn: Column | null;
  overIndex: number | null;
}