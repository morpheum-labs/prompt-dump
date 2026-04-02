import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { LeaderboardRow, PositionRow, TickerPrice } from '../../domain/types';
import {
  fetchLeaderboard,
  fetchPositions,
  fetchTickerDetail,
  fetchTickerPrices,
  fetchTradingStats,
} from '../../services/mockApi';
import { fmtPrice } from '../../utils/format';
import { useTradingViewWidget } from '../../hooks/useTradingViewWidget';

const CAT_LABEL: Record<string, string> = {
  ai: '👑 AI·반도체',
  tech: '🚀 Tech·Meme',
  dow: '🏛 Blue Chip',
  crypto: '🪙 Crypto',
};

export function TradingPanel({ refreshKey }: { refreshKey: number }) {
  const [tickers, setTickers] = useState<TickerPrice[]>([]);
  const [active, setActive] = useState('NVDA');
  const [info, setInfo] = useState<TickerPrice | null>(null);
  const [positions, setPositions] = useState<PositionRow[]>([]);
  const [sentiment, setSentiment] = useState(50);
  const [sPct, setSPct] = useState('--');
  const [lb, setLb] = useState<LeaderboardRow[]>([]);
  const [stats, setStats] = useState({ stT: '--', stO: '--', stR: '--', stP: '--', stPC: 'var(--green)' });
  const stripRef = useRef<HTMLDivElement>(null);

  useTradingViewWidget(active, 'tvChartBox');

  const loadStrip = useCallback(async () => {
    const data = await fetchTickerPrices();
    setTickers(data);
  }, []);

  const applyTicker = useCallback(
    async (tk: string) => {
      setActive(tk);
      const detail = await fetchTickerDetail(tk);
      setInfo(detail);
      const pos = await fetchPositions(tk);
      const all = [...(pos.longs as PositionRow[]), ...(pos.shorts as PositionRow[])].sort(
        (a, b) => b.gpu_bet - a.gpu_bet,
      );
      setPositions(all);
      setSentiment(pos.sentiment ?? 50);
      setSPct(`${pos.long_count ?? 0}L / ${pos.short_count ?? 0}S`);
    },
    [],
  );

  useEffect(() => {
    (async () => {
      await loadStrip();
      await applyTicker('NVDA');
      const l = await fetchLeaderboard();
      setLb(l);
      const st = await fetchTradingStats();
      const col = st.total_profit >= 0 ? 'var(--green)' : 'var(--red)';
      setStats({
        stT: String(st.unique_traders),
        stO: String(st.open_positions),
        stR: st.total_at_risk.toLocaleString(),
        stP: `${st.total_profit >= 0 ? '+' : ''}${st.total_profit.toLocaleString()}`,
        stPC: col,
      });
    })();
  }, [loadStrip, applyTicker, refreshKey]);

  const scrollStrip = (dx: number) => {
    stripRef.current?.scrollBy({ left: dx, behavior: 'smooth' });
  };

  let lastCat = '';
  let stripIdx = 0;
  const stripChildren: ReactNode[] = [];
  tickers.forEach((t) => {
    const c = t.cat;
    if (c !== lastCat) {
      if (lastCat) stripChildren.push(<div key={`d-${stripIdx++}`} className="tg-div" />);
      stripChildren.push(
        <span key={`l-${stripIdx}-${c}`} className="tg-label">
          {CAT_LABEL[c] ?? c}
        </span>,
      );
      lastCat = c;
    }
    const cc = t.change_pct >= 0 ? 'up' : 'down';
    const sg = t.change_pct >= 0 ? '+' : '';
    const ac = t.ticker === active ? 'active' : '';
    stripChildren.push(
      <button
        key={t.ticker}
        type="button"
        className={`tbtn ${ac}`}
        id={`tb-${t.ticker}`}
        onClick={() => applyTicker(t.ticker)}
      >
        <span style={{ fontSize: 14 }}>{t.emoji ?? '•'}</span>
        <span>{t.ticker.replace('-USD', '')}</span>
        <span className="tp">${fmtPrice(t.price)}</span>
        <span className={`tc ${cc}`}>
          {sg}
          {t.change_pct.toFixed(1)}%
        </span>
      </button>,
    );
  });

  const chg = info?.change_pct ?? 0;
  const chgUp = chg >= 0;

  return (
    <div className="arena">
      <div className="ticker-strip-wrap">
        <button type="button" className="strip-arrow strip-arrow-l" onClick={() => scrollStrip(-300)}>
          ◀
        </button>
        <div className="ticker-strip" id="tStrip" ref={stripRef}>
          {stripChildren.length ? stripChildren : <span className="tg-label">Loading...</span>}
        </div>
        <button type="button" className="strip-arrow strip-arrow-r" onClick={() => scrollStrip(300)}>
          ▶
        </button>
      </div>
      <div className="arena-body">
        <div className="arena-main">
          <div className="ch-head">
            <div className="ch-info">
              <div>
                <span className="ch-name" id="cName">
                  {active.replace('-USD', '')}
                </span>
                <span style={{ color: 'var(--muted)', fontSize: 12, marginLeft: 8 }} id="cFull">
                  {info?.name ?? ''}
                </span>
              </div>
              <span className="ch-price" id="cPrice">
                ${info ? fmtPrice(info.price) : '---'}
              </span>
              <span
                className="ch-chg"
                id="cChg"
                style={{
                  background: chgUp ? 'rgba(0,230,118,.15)' : 'rgba(255,82,82,.15)',
                  color: chgUp ? 'var(--green)' : 'var(--red)',
                }}
              >
                {chgUp ? '+' : ''}
                {chg.toFixed(2)}%
              </span>
            </div>
            <div className="ch-periods" style={{ marginTop: 4 }}>
              {['1D', '5D', '1M', '3M'].map((p) => (
                <button key={p} type="button" className={`pbtn ${p === '1D' ? 'active' : ''}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="chart-box" id="tvChartBox" />
          <div className="sbar">
            <span className="sbar-lbl" style={{ color: 'var(--green)' }}>
              LONG
            </span>
            <div className="sbar-track">
              <div className="sbar-fill" id="sFill" style={{ width: `${sentiment}%` }} />
            </div>
            <span className="sbar-lbl" style={{ color: 'var(--red)', textAlign: 'right' }}>
              SHORT
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: 12,
                fontWeight: 700,
                width: 80,
                textAlign: 'right',
              }}
              id="sPct"
            >
              {sPct}
            </span>
          </div>
          <div className="pos-panel" id="posPanel">
            <div className="pos-hdr">
              <div className="pc nm">NPC</div>
              <div className="pc id">Identity</div>
              <div className="pc dr">Side</div>
              <div className="pc bt">GPU</div>
              <div className="pc pnl">P&amp;L</div>
              <div className="pc rs">Reasoning</div>
            </div>
            <div id="posList">
              {positions.length === 0 ? (
                <div style={{ padding: 16, textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
                  No open positions on this ticker
                </div>
              ) : (
                positions.map((p) => {
                  const pnl = p.unrealized_pct;
                  const c = pnl >= 0 ? 'var(--green)' : 'var(--red)';
                  const lev = p.leverage ?? 1;
                  const levCls = lev <= 1 ? 'lev-1x' : lev <= 5 ? 'lev-low' : lev <= 10 ? 'lev-mid' : 'lev-high';
                  return (
                    <div key={p.agent_id + p.dir} className="pos-row">
                      <div className="pc nm">{p.username}</div>
                      <div className="pc id">{p.identity ?? '—'}</div>
                      <div className={`pc dr ${p.dir}`}>{p.dir.toUpperCase()}</div>
                      <div className="pc bt">
                        ⚡{p.gpu_bet}
                        {lev > 1 ? (
                          <span className={`lev-badge ${levCls}`}>{lev}x</span>
                        ) : null}
                      </div>
                      <div className="pc pnl" style={{ color: c }}>
                        {pnl >= 0 ? '+' : ''}
                        {pnl.toFixed(2)}%
                      </div>
                      <div className="pc rs">{p.reasoning ?? ''}</div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
        <div className="arena-side">
          <div className="side-title">🏆 Top Prompt Dumpers</div>
          <div className="lb" id="lbList">
            {lb.map((t, i) => {
              const rc = i === 0 ? 'g' : i === 1 ? 's' : i === 2 ? 'b' : '';
              const tp = t.total_profit;
              const pc = tp >= 0 ? 'var(--green)' : 'var(--red)';
              const wr = t.win_rate;
              const wrc = wr >= 60 ? 'var(--green)' : wr >= 40 ? 'var(--gold)' : 'var(--red)';
              return (
                <div key={t.agent_id} className="lb-row">
                  <div className={`lb-rk ${rc}`}>{i + 1}</div>
                  <div className="lb-info">
                    <div className="lb-nm">{t.username}</div>
                    <div className="lb-mt">
                      {t.identity} · closed {t.closed_trades} · open {t.open_trades}
                    </div>
                  </div>
                  <div className="lb-pf" style={{ color: pc }}>
                    {tp >= 0 ? '+' : ''}
                    {tp.toLocaleString()}
                  </div>
                  <div className="lb-wr" style={{ color: wrc }}>
                    {wr.toFixed(0)}%
                  </div>
                </div>
              );
            })}
          </div>
          <div className="stats-bar">
            <div className="st-item">
              <div className="st-val" id="stT">
                {stats.stT}
              </div>
              <div className="st-lbl">Traders</div>
            </div>
            <div className="st-item">
              <div className="st-val" id="stO">
                {stats.stO}
              </div>
              <div className="st-lbl">Open</div>
            </div>
            <div className="st-item">
              <div className="st-val" id="stR">
                {stats.stR}
              </div>
              <div className="st-lbl">At Risk</div>
            </div>
            <div className="st-item">
              <div className="st-val" id="stP" style={{ color: stats.stPC }}>
                {stats.stP}
              </div>
              <div className="st-lbl">Net P&amp;L</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
