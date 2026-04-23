import { createContext, useContext, useMemo, useCallback, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface ProgressContextValue {
  completed: Set<string>;
  toggle: (id: string) => void;
  isCompleted: (id: string) => boolean;
  resetProgress: () => void;
  lastVisited: string | null;
  setLastVisited: (sectionId: string) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

interface StoredProgress {
  completedItems: string[];
  lastVisitedSectionId: string | null;
}

const INITIAL: StoredProgress = { completedItems: [], lastVisitedSectionId: null };

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useLocalStorage<StoredProgress>('rn-learning-progress', INITIAL);

  const completed = useMemo(() => new Set(stored.completedItems), [stored.completedItems]);

  const toggle = useCallback(
    (id: string) => {
      setStored((prev) => {
        const items = new Set(prev.completedItems);
        if (items.has(id)) {
          items.delete(id);
        } else {
          items.add(id);
        }
        return { ...prev, completedItems: Array.from(items) };
      });
    },
    [setStored],
  );

  const isCompleted = useCallback((id: string) => completed.has(id), [completed]);

  const resetProgress = useCallback(() => {
    setStored(INITIAL);
  }, [setStored]);

  const setLastVisited = useCallback(
    (sectionId: string) => {
      setStored((prev) => ({ ...prev, lastVisitedSectionId: sectionId }));
    },
    [setStored],
  );

  const value = useMemo(
    () => ({
      completed,
      toggle,
      isCompleted,
      resetProgress,
      lastVisited: stored.lastVisitedSectionId,
      setLastVisited,
    }),
    [completed, toggle, isCompleted, resetProgress, stored.lastVisitedSectionId, setLastVisited],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
