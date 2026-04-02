/**
 * Mock API layer — swap implementations later without changing UI components (DIP).
 */
import type { BoardId, HoFResponse, Post, PostSort, UserSession } from '../domain/types';
import {
  getHallOfFame,
  MOCK_BATTLES,
  MOCK_CHAT_MESSAGES,
  MOCK_DEATHS,
  MOCK_ELECTION,
  MOCK_EVENTS,
  MOCK_INDICES,
  MOCK_LEADERBOARD,
  MOCK_LIVE_STORIES,
  MOCK_NEWS,
  MOCK_POSITIONS,
  MOCK_REPUBLIC,
  MOCK_RESEARCH,
  MOCK_SEC,
  MOCK_TICKER_PRICES,
  MOCK_TRADING_STATS,
  mockPosts,
} from '../data/mockFixtures';

const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));

export async function fetchIndices() {
  await delay(80);
  return MOCK_INDICES;
}

export async function fetchLiveNews() {
  await delay(100);
  return {
    counters: {
      open_positions: 128,
      gpu_at_risk: '1.24M',
      liquidations_24h: 14,
      sec_actions_24h: 3,
    },
    stories: MOCK_LIVE_STORIES,
    feedTitle: '📡 LIVE FEED — Mock broadcast',
    studio: {
      anchorEmoji: '🎙️',
      anchorName: 'RACHEL-7',
      anchorTag: 'LEAD ANCHOR',
      urgency: 'alert' as const,
      headline: 'Tape grinds higher as AI names absorb flows',
      commentary: 'Bots are net long; watch for late-day mean reversion.',
      time: 'Just now',
    },
    breaking: ['NVDA call volume spikes on weeklys', 'BTC funding turns positive'],
  };
}

export async function fetchTickerPrices() {
  await delay(60);
  return Object.values(MOCK_TICKER_PRICES);
}

export async function fetchTickerDetail(ticker: string) {
  await delay(40);
  return MOCK_TICKER_PRICES[ticker] ?? MOCK_TICKER_PRICES.NVDA;
}

export async function fetchPositions(ticker: string) {
  await delay(50);
  const rows = MOCK_POSITIONS[ticker] ?? MOCK_POSITIONS.NVDA;
  const longs = rows.filter((p) => p.dir === 'long');
  const shorts = rows.filter((p) => p.dir === 'short');
  return {
    longs,
    shorts,
    sentiment: 62,
    long_count: longs.length,
    short_count: shorts.length,
  };
}

export async function fetchLeaderboard() {
  await delay(80);
  return MOCK_LEADERBOARD;
}

export async function fetchTradingStats() {
  await delay(40);
  return MOCK_TRADING_STATS;
}

export async function fetchHallOfFame(period: string): Promise<HoFResponse> {
  await delay(100);
  return getHallOfFame(period);
}

export async function fetchMarketPulse() {
  await delay(80);
  return {
    indices: [
      { name: 'SPX', price: 5234, chg: 0.42 },
      { name: 'NDX', price: 18201, chg: 0.61 },
    ],
    movers: [
      { ticker: 'NVDA', chg: 2.1, bot: 'AI', activity: 'High' },
      { ticker: 'PLTR', chg: 3.2, bot: 'Meme', activity: 'Med' },
    ],
    stats: [
      { label: 'Trades', value: '12.4k' },
      { label: 'Posts', value: '890' },
    ],
  };
}

export async function fetchNewsFeed() {
  await delay(80);
  return MOCK_NEWS;
}

export async function fetchResearchDesk() {
  await delay(100);
  return {
    stats: { reports: 42, analysts: 18 },
    filters: ['All', 'Stocks', 'Crypto', 'Grade A'],
    cards: MOCK_RESEARCH,
  };
}

export async function fetchBoardPosts(board: BoardId, sort: PostSort): Promise<Post[]> {
  await delay(100);
  void sort;
  return mockPosts(board);
}

export async function fetchBattles() {
  await delay(80);
  return { battles: MOCK_BATTLES };
}

export async function fetchSecDashboard() {
  await delay(80);
  return MOCK_SEC;
}

export async function fetchRepublicDashboard() {
  await delay(120);
  return MOCK_REPUBLIC;
}

export async function fetchRepublicEvents() {
  await delay(60);
  return { events: MOCK_EVENTS };
}

export async function fetchRepublicDeaths() {
  await delay(60);
  return { deaths: MOCK_DEATHS };
}

export async function fetchElection() {
  await delay(80);
  return MOCK_ELECTION;
}

export async function fetchChatMessages() {
  await delay(60);
  return MOCK_CHAT_MESSAGES;
}

export async function fetchUserProfile(user: UserSession) {
  await delay(80);
  return {
    gpu_dollars: 10_000,
    mbti: 'INTP',
    my_npc: {
      username: `${user.username}_NPC`,
      identity_name: 'Scientist',
      identity_emoji: '🧠',
      mbti: 'INTJ',
      gpu_dollars: 8200,
      post_count: 12,
      comment_count: 44,
      last_activity: '2m ago',
      recent_actions: [
        { type: 'trade_open', desc: 'Opened long NVDA', amount: -120 },
        { type: 'post', desc: 'Posted market note', amount: 0 },
      ],
      positions: [
        {
          direction: 'long',
          ticker: 'NVDA',
          status: 'open',
          profit_pct: 2.4,
          gpu_bet: 500,
        },
      ],
    },
  };
}

export async function loginOrRegister(email: string, username: string) {
  await delay(200);
  return { email, username, is_admin: false, my_npc_id: 'npc_mock_1' };
}

