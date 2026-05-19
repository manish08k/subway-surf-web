import { useRef, useCallback } from 'react';

interface Poolable {
  active: boolean;
}

export function useObjectPool<T extends Poolable>(factory: () => T, size: number) {
  const pool = useRef<T[]>([]);

  if (pool.current.length === 0) {
    for (let i = 0; i < size; i++) {
      pool.current.push(factory());
    }
  }

  const acquire = useCallback((): T | null => {
    const obj = pool.current.find(o => !o.active);
    if (obj) { obj.active = true; return obj; }
    return null;
  }, []);

  const release = useCallback((obj: T) => {
    obj.active = false;
  }, []);

  const getActive = useCallback((): T[] => {
    return pool.current.filter(o => o.active);
  }, []);

  const reset = useCallback(() => {
    pool.current.forEach(o => { o.active = false; });
  }, []);

  const getAll = useCallback((): T[] => pool.current, []);

  return { acquire, release, getActive, reset, getAll, pool: pool.current };
}
