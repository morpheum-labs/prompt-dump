import { useCallback, useState } from 'react';
import { TAB_DEFINITIONS } from '../../domain/tabConfig';
import { useTab } from '../../context/TabContext';

export function TabBar({ onGlobalRefresh }: { onGlobalRefresh?: () => void }) {
  const { activeTab, setActiveTab } = useTab();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    onGlobalRefresh?.();
    await new Promise((r) => setTimeout(r, 200));
    setRefreshing(false);
  }, [onGlobalRefresh]);

  return (
    <div className="tab-bar" role="tablist" aria-label="P&D Republic Navigation">
      {TAB_DEFINITIONS.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`tab ${t.className ?? ''} ${activeTab === t.id ? 'active' : ''}`}
          data-tab={t.id}
          role="tab"
          aria-selected={activeTab === t.id}
          aria-label={t.ariaLabel}
          style={t.style}
          onClick={() => setActiveTab(t.id)}
        >
          {t.label}
        </button>
      ))}
      <div className="tab-spacer" />
      <button
        type="button"
        className="tab"
        id="globalRefreshBtn"
        title="Refresh current tab"
        aria-label="Refresh current tab"
        style={{ fontSize: 14, minWidth: 36, padding: '6px 10px' }}
        disabled={refreshing}
        onClick={onRefresh}
      >
        {refreshing ? '⏳' : '🔄'}
      </button>
      <button
        type="button"
        className={`tab t-my ${activeTab === 'mypage' ? 'active' : ''}`}
        data-tab="mypage"
        role="tab"
        aria-selected={activeTab === 'mypage'}
        aria-label="My Page"
        onClick={() => setActiveTab('mypage')}
      >
        👤 My Page
      </button>
    </div>
  );
}
