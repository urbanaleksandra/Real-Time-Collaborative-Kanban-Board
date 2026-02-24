// src/utils/api.ts
// TODO: Implement mock API with 30% failure rate

import { Column } from '../types';

interface MoveTaskPayload {
  taskId: string;
  toColumn: Column;
  toIndex: number;
}

/**
 * Simulates a network call to persist a task move.
 * - Resolves after 400–800ms random delay
 * - Rejects with Error('Server error') 30% of the time
 */
export async function apiMoveTask(payload: MoveTaskPayload): Promise<void> {
  // TODO: Implement delay between 400 and 800ms
  // TODO: Randomly reject 30% of the time
  throw new Error('Not implemented');
}
