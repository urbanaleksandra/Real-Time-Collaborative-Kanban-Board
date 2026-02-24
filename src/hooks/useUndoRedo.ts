// src/hooks/useUndoRedo.ts
// TODO: Implement keyboard listener for Ctrl+Z / Ctrl+Y

import { useEffect } from 'react';
import { useBoardContext } from '../context/BoardContext';

export function useUndoRedo() {
  const { state, dispatch } = useBoardContext();

  const canUndo = state.historyIndex > 0;
  const canRedo = state.historyIndex < state.history.length - 1;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // TODO: Listen for Ctrl+Z (undo) and Ctrl+Y or Ctrl+Shift+Z (redo)
      // Dispatch 'UNDO' or 'REDO' actions accordingly
      // Make sure to call e.preventDefault() to avoid browser default behavior
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch]);

  return { canUndo, canRedo };
}
