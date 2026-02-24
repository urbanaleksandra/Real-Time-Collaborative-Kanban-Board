// src/__tests__/boardReducer.test.ts
import { boardReducer, initialState, BoardAction } from '../context/BoardContext';
import { BoardState, Task } from '../types';

const mockTasks: Task[] = [
  { id: 't1', title: 'Task 1', description: '', priority: 'low', column: 'todo', order: 0, createdAt: '2024-01-01' },
  { id: 't2', title: 'Task 2', description: '', priority: 'high', column: 'todo', order: 1, createdAt: '2024-01-02' },
  { id: 't3', title: 'Task 3', description: '', priority: 'medium', column: 'in-progress', order: 0, createdAt: '2024-01-03' },
];

function loadedState(): BoardState {
  return boardReducer(initialState, { type: 'LOAD_TASKS', tasks: mockTasks });
}

// ─── LOAD_TASKS ───────────────────────────────────────────────────────────────

describe('LOAD_TASKS', () => {
  test('populates tasks record keyed by id', () => {
    const state = loadedState();
    expect(Object.keys(state.tasks)).toHaveLength(3);
    expect(state.tasks['t1']).toMatchObject({ id: 't1', title: 'Task 1' });
  });

  test('builds columns with ordered task ids', () => {
    const state = loadedState();
    expect(state.columns['todo']).toEqual(['t1', 't2']);
    expect(state.columns['in-progress']).toEqual(['t3']);
    expect(state.columns['done']).toEqual([]);
  });
});

// ─── MOVE_TASK ────────────────────────────────────────────────────────────────

describe('MOVE_TASK', () => {
  test('moves task to a different column at given index', () => {
    const state = loadedState();
    const next = boardReducer(state, {
      type: 'MOVE_TASK',
      taskId: 't1',
      toColumn: 'done',
      toIndex: 0,
    });
    expect(next.columns['todo']).not.toContain('t1');
    expect(next.columns['done'][0]).toBe('t1');
    expect(next.tasks['t1'].column).toBe('done');
  });

  test('reorders task within the same column', () => {
    const state = loadedState();
    const next = boardReducer(state, {
      type: 'MOVE_TASK',
      taskId: 't1',
      toColumn: 'todo',
      toIndex: 1,
    });
    expect(next.columns['todo']).toEqual(['t2', 't1']);
  });

  test('pushes snapshot to history on move', () => {
    const state = loadedState();
    const next = boardReducer(state, {
      type: 'MOVE_TASK',
      taskId: 't1',
      toColumn: 'done',
      toIndex: 0,
    });
    expect(next.history.length).toBeGreaterThan(0);
    expect(next.historyIndex).toBe(next.history.length - 1);
  });

  test('caps history at 20 entries', () => {
    let state = loadedState();
    for (let i = 0; i < 25; i++) {
      const col = i % 2 === 0 ? 'done' : 'todo';
      state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't1', toColumn: col, toIndex: 0 });
    }
    expect(state.history.length).toBeLessThanOrEqual(20);
  });

  test('trims future history when moving after undo', () => {
    let state = loadedState();
    state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't1', toColumn: 'done', toIndex: 0 });
    state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't2', toColumn: 'done', toIndex: 1 });
    state = boardReducer(state, { type: 'UNDO' });
    const histLenBeforeMove = state.history.length;
    state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't3', toColumn: 'done', toIndex: 0 });
    // Future (redo) history after the current index should be cleared
    expect(state.history.length).toBeLessThanOrEqual(histLenBeforeMove);
    expect(state.historyIndex).toBe(state.history.length - 1);
  });
});

// ─── UNDO / REDO ──────────────────────────────────────────────────────────────

describe('UNDO / REDO', () => {
  test('UNDO restores previous state', () => {
    let state = loadedState();
    const beforeMove = { ...state.columns };
    state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't1', toColumn: 'done', toIndex: 0 });
    state = boardReducer(state, { type: 'UNDO' });
    expect(state.columns['todo']).toEqual(beforeMove['todo']);
    expect(state.columns['done']).toEqual(beforeMove['done']);
  });

  test('REDO reapplies undone move', () => {
    let state = loadedState();
    state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't1', toColumn: 'done', toIndex: 0 });
    const afterMove = { ...state.columns };
    state = boardReducer(state, { type: 'UNDO' });
    state = boardReducer(state, { type: 'REDO' });
    expect(state.columns['done']).toEqual(afterMove['done']);
  });

  test('UNDO does nothing when no history', () => {
    const state = loadedState();
    const same = boardReducer(state, { type: 'UNDO' });
    expect(same.columns).toEqual(state.columns);
  });

  test('REDO does nothing when at latest state', () => {
    let state = loadedState();
    state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't1', toColumn: 'done', toIndex: 0 });
    const same = boardReducer(state, { type: 'REDO' });
    expect(same.columns).toEqual(state.columns);
  });
});

// ─── OPTIMISTIC ROLLBACK ──────────────────────────────────────────────────────

describe('MOVE_TASK_OPTIMISTIC_ROLLBACK', () => {
  test('restores tasks and columns from snapshot', () => {
    let state = loadedState();
    const snapshot = { tasks: { ...state.tasks }, columns: { ...state.columns } };
    state = boardReducer(state, { type: 'MOVE_TASK', taskId: 't1', toColumn: 'done', toIndex: 0 });
    state = boardReducer(state, { type: 'MOVE_TASK_OPTIMISTIC_ROLLBACK', snapshot });
    expect(state.columns['todo']).toEqual(snapshot.columns['todo']);
    expect(state.columns['done']).toEqual(snapshot.columns['done']);
  });
});

// ─── SET_SEARCH ───────────────────────────────────────────────────────────────

describe('SET_SEARCH', () => {
  test('updates searchQuery', () => {
    const state = boardReducer(initialState, { type: 'SET_SEARCH', query: 'hello' });
    expect(state.searchQuery).toBe('hello');
  });
});

// ─── SET_SORT ─────────────────────────────────────────────────────────────────

const PRIORITY_ORDER: Record<Task['priority'], number> = {
  low: 0, medium: 1, high: 2, critical: 3,
};

describe('SET_SORT', () => {
  test('sorts todo column by priority asc', () => {
    let state = boardReducer(initialState, {
      type: 'LOAD_TASKS',
      tasks: [
        { id: 'a', title: 'A', description: '', priority: 'critical', column: 'todo', order: 0, createdAt: '' },
        { id: 'b', title: 'B', description: '', priority: 'low', column: 'todo', order: 1, createdAt: '' },
        { id: 'c', title: 'C', description: '', priority: 'high', column: 'todo', order: 2, createdAt: '' },
      ],
    });
    state = boardReducer(state, { type: 'SET_SORT', column: 'todo', direction: 'asc' });
    const priorities = state.columns['todo'].map(id => PRIORITY_ORDER[state.tasks[id].priority]);
    expect(priorities).toEqual([...priorities].sort((a, b) => a - b));
  });

  test('sorts todo column by priority desc', () => {
    let state = boardReducer(initialState, {
      type: 'LOAD_TASKS',
      tasks: [
        { id: 'a', title: 'A', description: '', priority: 'low', column: 'todo', order: 0, createdAt: '' },
        { id: 'b', title: 'B', description: '', priority: 'critical', column: 'todo', order: 1, createdAt: '' },
      ],
    });
    state = boardReducer(state, { type: 'SET_SORT', column: 'todo', direction: 'desc' });
    const priorities = state.columns['todo'].map(id => PRIORITY_ORDER[state.tasks[id].priority]);
    expect(priorities).toEqual([...priorities].sort((a, b) => b - a));
  });

  test('restores original order when direction is null', () => {
    let state = boardReducer(initialState, {
      type: 'LOAD_TASKS',
      tasks: [
        { id: 'a', title: 'A', description: '', priority: 'low', column: 'todo', order: 0, createdAt: '' },
        { id: 'b', title: 'B', description: '', priority: 'critical', column: 'todo', order: 1, createdAt: '' },
      ],
    });
    const original = [...state.columns['todo']];
    state = boardReducer(state, { type: 'SET_SORT', column: 'todo', direction: 'asc' });
    state = boardReducer(state, { type: 'SET_SORT', column: 'todo', direction: null });
    expect(state.columns['todo']).toEqual(original);
  });

  test('sort is stable for equal priorities', () => {
    const tasks: Task[] = [
      { id: 'a', title: 'A', description: '', priority: 'medium', column: 'todo', order: 0, createdAt: '' },
      { id: 'b', title: 'B', description: '', priority: 'medium', column: 'todo', order: 1, createdAt: '' },
      { id: 'c', title: 'C', description: '', priority: 'medium', column: 'todo', order: 2, createdAt: '' },
    ];
    let state = boardReducer(initialState, { type: 'LOAD_TASKS', tasks });
    state = boardReducer(state, { type: 'SET_SORT', column: 'todo', direction: 'asc' });
    expect(state.columns['todo']).toEqual(['a', 'b', 'c']);
  });
});
