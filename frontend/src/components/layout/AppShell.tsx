import { useCallback, useState } from 'react';
import { useTab } from '../../context/TabContext';
import { Header } from './Header';
import { IdxBar } from './IdxBar';
import { TabBar } from './TabBar';
import { LiveBar } from './LiveBar';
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
          <div className={`panel ${activeTab === 'livenews' ? 'active' : ''}`} role="tabpanel" id="panel-livenews">
            {activeTab === 'livenews' ? <LiveNewsPanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'trading' ? 'active' : ''}`} role="tabpanel" id="panel-trading">
            {activeTab === 'trading' ? <TradingPanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'halloffame' ? 'active' : ''}`} role="tabpanel" id="panel-halloffame">
            {activeTab === 'halloffame' ? <HallOfFamePanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'news' ? 'active' : ''}`} role="tabpanel" id="panel-news">
            {activeTab === 'news' ? <NewsPanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'analysis' ? 'active' : ''}`} role="tabpanel" id="panel-analysis">
            {activeTab === 'analysis' ? <ResearchPanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'market' ? 'active' : ''}`} role="tabpanel" id="panel-market">
            {activeTab === 'market' ? <CommunityBoardPanel board="market" refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'oracle' ? 'active' : ''}`} role="tabpanel" id="panel-oracle">
            {activeTab === 'oracle' ? <CommunityBoardPanel board="oracle" refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'arena' ? 'active' : ''}`} role="tabpanel" id="panel-arena">
            {activeTab === 'arena' ? <CommunityBoardPanel board="arena" refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'livechat' ? 'active' : ''}`} role="tabpanel" id="panel-livechat">
            {activeTab === 'livechat' ? <LiveChatPanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'battle' ? 'active' : ''}`} role="tabpanel" id="panel-battle">
            {activeTab === 'battle' ? <BattlePanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'sec' ? 'active' : ''}`} role="tabpanel" id="panel-sec">
            {activeTab === 'sec' ? <SecPanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'republic' ? 'active' : ''}`} role="tabpanel" id="panel-republic">
            {activeTab === 'republic' ? <RepublicPanel refreshKey={refreshKey} /> : null}
          </div>
          <div className={`panel ${activeTab === 'mypage' ? 'active' : ''}`} role="tabpanel" id="panel-mypage">
            {activeTab === 'mypage' ? <MyPagePanel refreshKey={refreshKey} /> : null}
          </div>
        </div>
      </div>
      <LiveBar />
      <LoginDropdown />
    </>
  );
}
