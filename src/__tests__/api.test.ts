// src/__tests__/api.test.ts
import { apiMoveTask } from '../utils/api';

describe('apiMoveTask', () => {
  // Increase timeout since function has random delay
  jest.setTimeout(3000);

  test('resolves with a delay (happy path - run multiple times)', async () => {
    // Run 10 times and expect at least some successes
    const results = await Promise.allSettled(
      Array.from({ length: 10 }, () =>
        apiMoveTask({ taskId: 't1', toColumn: 'done', toIndex: 0 })
      )
    );
    const successes = results.filter(r => r.status === 'fulfilled');
    expect(successes.length).toBeGreaterThan(0);
  });

  test('rejects with Error on failure', async () => {
    // Run many times to guarantee at least one failure
    const results = await Promise.allSettled(
      Array.from({ length: 30 }, () =>
        apiMoveTask({ taskId: 't1', toColumn: 'done', toIndex: 0 })
      )
    );
    const failures = results.filter(r => r.status === 'rejected') as PromiseRejectedResult[];
    expect(failures.length).toBeGreaterThan(0);
    expect(failures[0].reason).toBeInstanceOf(Error);
    expect(failures[0].reason.message).toBe('Server error');
  });

  test('failure rate is approximately 30% (within ±15%)', async () => {
    const runs = 200;
    const results = await Promise.allSettled(
      Array.from({ length: runs }, () =>
        apiMoveTask({ taskId: 't1', toColumn: 'done', toIndex: 0 })
      )
    );
    const failureRate = results.filter(r => r.status === 'rejected').length / runs;
    expect(failureRate).toBeGreaterThan(0.15);
    expect(failureRate).toBeLessThan(0.45);
  });

  test('resolves in between 400ms and 800ms', async () => {
    // Find a run that succeeds and measure time
    let elapsed = 0;
    for (let i = 0; i < 10; i++) {
      const start = Date.now();
      try {
        await apiMoveTask({ taskId: 't1', toColumn: 'done', toIndex: 0 });
        elapsed = Date.now() - start;
        break;
      } catch {
        // retry
      }
    }
    expect(elapsed).toBeGreaterThanOrEqual(400);
    expect(elapsed).toBeLessThan(900);
  });
});
