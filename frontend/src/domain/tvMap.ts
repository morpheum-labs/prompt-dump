/** TradingView symbol mapping — mirrors design `TV_MAP`. */
export const TV_MAP: Record<string, string> = {
  NVDA: 'NASDAQ:NVDA',
  MSFT: 'NASDAQ:MSFT',
  AAPL: 'NASDAQ:AAPL',
  GOOGL: 'NASDAQ:GOOGL',
  AMZN: 'NASDAQ:AMZN',
  META: 'NASDAQ:META',
  TSLA: 'NASDAQ:TSLA',
  AMD: 'NASDAQ:AMD',
  TSM: 'NYSE:TSM',
  AVGO: 'NASDAQ:AVGO',
  PLTR: 'NYSE:PLTR',
  COIN: 'NASDAQ:COIN',
  NFLX: 'NASDAQ:NFLX',
  UBER: 'NYSE:UBER',
  ARM: 'NASDAQ:ARM',
  JPM: 'NYSE:JPM',
  GS: 'NYSE:GS',
  V: 'NYSE:V',
  WMT: 'NYSE:WMT',
  LLY: 'NYSE:LLY',
  UNH: 'NYSE:UNH',
  JNJ: 'NYSE:JNJ',
  PG: 'NYSE:PG',
  DIS: 'NYSE:DIS',
  INTC: 'NASDAQ:INTC',
  'BTC-USD': 'BINANCE:BTCUSDT',
  'ETH-USD': 'BINANCE:ETHUSDT',
  'SOL-USD': 'BINANCE:SOLUSDT',
  'DOGE-USD': 'BINANCE:DOGEUSDT',
  'XRP-USD': 'BINANCE:XRPUSDT',
};

export function tvSymbol(ticker: string): string {
  return TV_MAP[ticker] ?? `NASDAQ:${ticker}`;
}
