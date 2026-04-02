import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { BoardId, TabId } from '../domain/types';

interface TabContextValue {
  activeTab: TabId;
  setActiveTab: (t: TabId) => void;
  /** Boards that reuse community panel */
  boardForTab: (t: TabId) => BoardId | null;
}

const TabContext = createContext<TabContextValue | null>(null);

export function TabProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTabState] = useState<TabId>('livenews');

  const setActiveTab = useCallback((t: TabId) => {
    setActiveTabState(t);
  }, []);

  const boardForTab = useCallback((t: TabId): BoardId | null => {
    if (t === 'market' || t === 'oracle' || t === 'arena') return t;
    return null;
  }, []);

  const value = useMemo(
    () => ({ activeTab, setActiveTab, boardForTab }),
    [activeTab, setActiveTab, boardForTab],
  );

  return <TabContext.Provider value={value}>{children}</TabContext.Provider>;
}

export function useTab() {
  const ctx = useContext(TabContext);
  if (!ctx) throw new Error('useTab must be used within TabProvider');
  return ctx;
}
