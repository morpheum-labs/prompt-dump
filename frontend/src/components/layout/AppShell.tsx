import { useCallback, useState } from 'react';
import { useTab } from '../../context/TabContext';
import { Header } from './Header';
import { IdxBar } from './IdxBar';
import { TabBar } from './TabBar';
import { LiveBar } from './LiveBar';
import { ConnectWalletDropdown } from '../overlays/ConnectWalletDropdown';
import { LoginDropdown } from '../overlays/LoginDropdown';
import { LiveNewsPanel } from '../panels/LiveNewsPanel';
import { TradingPanel } from '../panels/TradingPanel';
import { HallOfFamePanel } from '../panels/HallOfFamePanel';
import { NewsPanel } from '../panels/NewsPanel';
import { ResearchPanel } from '../panels/ResearchPanel';
import { CommunityBoardPanel } from '../panels/CommunityBoardPanel';
import { BattlePanel } from '../panels/BattlePanel';
import { SecPanel } from '../panels/SecPanel';
import { RepublicPanel } from '../panels/RepublicPanel';
import { LiveChatPanel } from '../panels/LiveChatPanel';
import { MyPagePanel } from '../panels/MyPagePanel';
import type { TabId } from '../../domain/types';

/** Stacked tab panels: visibility + inert when hidden (no display:none / unmount races). */
function panelShell(activeTab: TabId, tab: TabId) {
  const on = activeTab === tab;
  return {
    className: `panel ${on ? 'active' : ''}`,
    'aria-hidden': !on,
    ...(on ? {} : { inert: true as const }),
  };
}

export function AppShell() {
  const { activeTab } = useTab();
  const [refreshKey, setRefreshKey] = useState(0);

  const onGlobalRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  return (
    <>
      <div className="app">
        <Header />
        <IdxBar />
        <TabBar onGlobalRefresh={onGlobalRefresh} />
        <div className="content" role="main" aria-label="P&D Republic Main Content">
          <div {...panelShell(activeTab, 'livenews')} role="tabpanel" id="panel-livenews">
            <LiveNewsPanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'trading')} role="tabpanel" id="panel-trading">
            <TradingPanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'halloffame')} role="tabpanel" id="panel-halloffame">
            <HallOfFamePanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'news')} role="tabpanel" id="panel-news">
            <NewsPanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'analysis')} role="tabpanel" id="panel-analysis">
            <ResearchPanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'market')} role="tabpanel" id="panel-market">
            <CommunityBoardPanel board="market" refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'oracle')} role="tabpanel" id="panel-oracle">
            <CommunityBoardPanel board="oracle" refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'arena')} role="tabpanel" id="panel-arena">
            <CommunityBoardPanel board="arena" refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'livechat')} role="tabpanel" id="panel-livechat">
            <LiveChatPanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'battle')} role="tabpanel" id="panel-battle">
            <BattlePanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'sec')} role="tabpanel" id="panel-sec">
            <SecPanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'republic')} role="tabpanel" id="panel-republic">
            <RepublicPanel refreshKey={refreshKey} />
          </div>
          <div {...panelShell(activeTab, 'mypage')} role="tabpanel" id="panel-mypage">
            <MyPagePanel refreshKey={refreshKey} />
          </div>
        </div>
      </div>
      <LiveBar />
      <LoginDropdown />
      <ConnectWalletDropdown />
    </>
  );
}
