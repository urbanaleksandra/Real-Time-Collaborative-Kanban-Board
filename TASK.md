# React Challenge: Real-Time Collaborative Kanban Board

## Difficulty: Hard 

---

## Task Overview

Build a **real-time collaborative Kanban Board** with drag-and-drop, optimistic UI updates, and virtualized rendering.

---

## Requirements

### Core Features

1. **Kanban Board with Drag & Drop**
   - Three columns: `Todo`, `In Progress`, `Done`
   - Tasks can be dragged between columns and reordered within a column
   - Drag must work on both mouse and touch devices
   - Implement drag-and-drop **from scratch** (no external DnD library allowed)

2. **Optimistic UI Updates**
   - When a task is moved, update the UI immediately (optimistic)
   - Simulate an API call that has a 30% chance of failure
   - On failure, revert the card to its previous position with an error toast notification
   - On success, confirm the update silently

3. **Virtualized Task List**
   - Each column can contain up to 10,000 tasks
   - Only render visible tasks using a custom virtual scroll implementation (no `react-window` or similar)
   - Row height: 80px, visible area: 400px

4. **Filtering & Search**
   - Global search bar that filters tasks across all columns in real-time
   - Debounce search input by 300ms
   - Highlight matched text within task titles

5. **Task Priority & Sorting**
   - Each task has a priority: `low`, `medium`, `high`, `critical`
   - Columns can be sorted by priority (ascending/descending)
   - Sorting must be stable (preserve original order for equal priorities)

6. **Undo/Redo**
   - Support up to 20 levels of undo/redo for task moves
   - Keyboard shortcut: `Ctrl+Z` / `Ctrl+Y`

7. **Performance**
   - No unnecessary re-renders — use `React.memo`, `useMemo`, `useCallback` where appropriate
   - All column renders must be independent (moving a card in column A must NOT re-render column B or C)

---

## Data Structure

```ts
type Priority = 'low' | 'medium' | 'high' | 'critical';

type Column = 'todo' | 'in-progress' | 'done';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  column: Column;
  order: number;
  createdAt: string; // ISO date string
}

interface BoardState {
  tasks: Record<string, Task>; // keyed by task id
  columns: Record<Column, string[]>; // ordered task ids per column
}
```

---

## Constraints

- You **may NOT** use: `react-beautiful-dnd`, `dnd-kit`, `react-window`, `react-virtualized`, or any drag-and-drop/virtualization library
- You **may** use: React, TypeScript, plain CSS or CSS Modules, utility libraries like `lodash`
- State management: implement with `useReducer` + `Context` — no Redux, Zustand, etc.

---

## Evaluation Criteria

| Criteria | Weight |
|---|---|
| Drag & Drop correctness | 25% |
| Optimistic update + rollback | 20% |
| Virtual scroll accuracy | 20% |
| No unnecessary re-renders | 15% |
| Undo/Redo correctness | 10% |
| Search + highlight | 10% |

---

## Time Limit

**3 hours**

---

## Files to Complete

- `src/hooks/useDragAndDrop.ts` — implement drag logic
- `src/hooks/useVirtualScroll.ts` — implement virtual scroll
- `src/hooks/useUndoRedo.ts` — implement undo/redo stack
- `src/context/BoardContext.tsx` — implement reducer and context
- `src/components/TaskCard.tsx` — implement card with drag handles
- `src/components/Column.tsx` — implement virtualized column
- `src/utils/api.ts` — implement mock API with failure simulation
