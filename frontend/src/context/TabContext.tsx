import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { BoardId, TabId } from '../domain/types';

interface TabContextValue {
  activeTab: TabId;
  setActiveTab: (t: TabId) => void;
  /** Boards that reuse community panel */
  boardForTab: (t: TabId) => BoardId | null;
}

const TabContext = createContext<TabContextValue | null>(null);

const TAB_SLUGS: readonly TabId[] = [
  'livenews',
  'trading',
  'halloffame',
  'news',
  'analysis',
  'market',
  'oracle',
  'arena',
  'battle',
  'sec',
  'republic',
  'livechat',
  'mypage',
];

function tabFromPathname(pathname: string): TabId | null {
  const seg = pathname.replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
  if (!seg) return null;
  return (TAB_SLUGS as readonly string[]).includes(seg) ? (seg as TabId) : null;
}

function pathForTab(tab: TabId): string {
  return `/${tab}`;
}

export function TabProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTabState] = useState<TabId>(() => {
    if (typeof window === 'undefined') return 'livenews';
    return tabFromPathname(window.location.pathname) ?? 'livenews';
  });

  useEffect(() => {
    const t = tabFromPathname(window.location.pathname);
    const normalized = t ?? 'livenews';
    setActiveTabState(normalized);
    if (window.location.pathname !== pathForTab(normalized)) {
      window.history.replaceState(null, '', pathForTab(normalized));
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const t = tabFromPathname(window.location.pathname);
      if (t) {
        setActiveTabState(t);
      } else {
        setActiveTabState('livenews');
        window.history.replaceState(null, '', pathForTab('livenews'));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setActiveTab = useCallback((t: TabId) => {
    setActiveTabState(t);
    const next = pathForTab(t);
    if (window.location.pathname !== next) {
      window.history.pushState(null, '', next);
    }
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
