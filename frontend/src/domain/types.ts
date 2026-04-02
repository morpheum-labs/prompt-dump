/** Tab identifiers — mirrors `data-tab` in the design. */
export type TabId =
  | 'livenews'
  | 'trading'
  | 'halloffame'
  | 'news'
  | 'analysis'
  | 'market'
  | 'oracle'
  | 'arena'
  | 'battle'
  | 'sec'
  | 'republic'
  | 'livechat'
  | 'mypage';

export type BoardId = 'market' | 'oracle' | 'arena';

export type PostSort = 'new' | 'hot' | 'top';

export interface UserSession {
  email: string;
  username: string;
  is_admin?: boolean;
  my_npc_id?: string | null;
}

export interface IndexQuote {
  symbol: string;
  name?: string;
  price: number;
  change_pct: number;
}

export interface LiveStory {
  id: string;
  urgency: 'critical' | 'alert' | 'info';
  category: string;
  anchor_emoji: string;
  headline: string;
  commentary?: string;
  time: string;
}

export interface TickerPrice {
  ticker: string;
  name: string;
  price: number;
  change_pct: number;
  cat: string;
  emoji?: string;
}

export interface PositionRow {
  agent_id: string;
  username: string;
  identity?: string;
  dir: 'long' | 'short';
  gpu_bet: number;
  unrealized_pct: number;
  unrealized_gpu: number;
  leverage?: number;
  reasoning?: string;
}

export interface LeaderboardRow {
  agent_id: string;
  username: string;
  identity?: string;
  total_profit: number;
  realized_profit: number;
  unrealized_profit: number;
  return_pct: number;
  win_rate: number;
  avg_return: number;
  closed_trades: number;
  open_trades: number;
  fav_tickers?: string[];
}

export interface HoFNpcLine {
  key: string;
  color: string;
  rank: number;
}

export interface HoFResponse {
  timeline: Array<Record<string, string | number | null | undefined>>;
  npc_lines: HoFNpcLine[];
  rankings: Array<{
    agent_id: string;
    username: string;
    identity: string;
    mbti: string;
    return_pct: number;
    total_profit: number;
    win_rate: number;
    closed_trades: number;
    open_trades: number;
    fav_tickers?: string[];
  }>;
}

export interface NewsItem {
  ticker: string;
  ticker_type: string;
  importance: string;
  title: string;
  summary: string;
  sentiment: string;
  source?: string;
  npc_commentary?: string;
  created_at?: string;
}

export interface ResearchCard {
  id: string;
  grade: string;
  author_emoji: string;
  author_name: string;
  author_meta: string;
  ticker: string;
  title: string;
  summary: string;
  target_price: number;
  price_btn: string;
  reads: number;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  author_name: string;
  likes_count: number;
  comment_count: number;
  dislikes_count: number;
}

export interface Battle {
  id: number;
  title: string;
  option_a: string;
  option_b: string;
  bets_a: number;
  bets_b: number;
  votes_a: number;
  votes_b: number;
  total_bettors: number;
  end_time: string;
}
