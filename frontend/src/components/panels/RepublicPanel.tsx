import { useCallback, useEffect, useRef, useState } from 'react';
import {
  fetchElection,
  fetchRepublicDashboard,
  fetchRepublicDeaths,
  fetchRepublicEvents,
} from '../../services/mockApi';
import { ID_META } from '../../domain/idMeta';
import { esc, fmtK } from '../../utils/format';

export function RepublicPanel({ refreshKey }: { refreshKey: number }) {
  const [dash, setDash] = useState<Awaited<ReturnType<typeof fetchRepublicDashboard>> | null>(null);
  const [events, setEvents] = useState<{ emoji?: string; name?: string; effect?: string; affected?: number }[]>([]);
  const [deaths, setDeaths] = useState<
    { name: string; cause: string; quote: string; resurrected: boolean; resurrect_pct: number }[]
  >([]);
  const [election, setElection] = useState<Awaited<ReturnType<typeof fetchElection>> | null>(null);
  const lorenzRef = useRef<HTMLCanvasElement>(null);

  const load = useCallback(async () => {
    const [r, ev, de, el] = await Promise.all([
      fetchRepublicDashboard(),
      fetchRepublicEvents(),
      fetchRepublicDeaths(),
      fetchElection(),
    ]);
    setDash(r);
    setEvents(ev.events ?? []);
    setDeaths(de.deaths ?? []);
    setElection(el);
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  useEffect(() => {
    if (!dash?.wealth?.lorenz?.length || !lorenzRef.current) return;
    const canvas = lorenzRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    const w = dash.wealth.lorenz;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(W, 0);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#a29bfe';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, H);
    w.forEach((pt: { pop_pct: number; wealth_pct: number }) => {
      ctx.lineTo((pt.pop_pct / 100) * W, H - (pt.wealth_pct / 100) * H);
    });
    ctx.stroke();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#a29bfe';
    ctx.beginPath();
    ctx.moveTo(0, H);
    w.forEach((pt: { pop_pct: number; wealth_pct: number }) => {
      ctx.lineTo((pt.pop_pct / 100) * W, H - (pt.wealth_pct / 100) * H);
    });
    ctx.lineTo(W, 0);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  }, [dash]);

  if (!dash) {
    return (
      <div className="republic-dash">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  const g = dash.gdp;
  const m = dash.money_supply;
  const w = dash.wealth;
  const sectors = dash.sectors;
  const risk = dash.risk;
  const pop = dash.population;
  const h = dash.happiness;

  const growthColor = (g.growth_pct ?? 0) >= 0 ? 'var(--green)' : 'var(--red)';
  const growthArrow = (g.growth_pct ?? 0) >= 0 ? '▲' : '▼';
  const giniColor =
    (w.gini ?? 0) > 0.5 ? 'var(--red)' : (w.gini ?? 0) > 0.35 ? 'var(--gold)' : 'var(--green)';
  const giniLabel =
    (w.gini ?? 0) > 0.6
      ? 'Oligarchy'
      : (w.gini ?? 0) > 0.45
        ? 'High Inequality'
        : (w.gini ?? 0) > 0.3
          ? 'Moderate'
          : 'Egalitarian';
  const hColor = (h.index ?? 50) >= 60 ? 'var(--green)' : (h.index ?? 50) >= 40 ? 'var(--gold)' : 'var(--red)';

  const bColors: Record<string, string> = {
    destitute: '#ff5252',
    poor: '#ff8a80',
    middle: '#ffd740',
    wealthy: '#69f0ae',
    elite: '#a29bfe',
  };
  const bLabels: Record<string, string> = {
    destitute: 'Destitute (<2K)',
    poor: 'Poor (2-5K)',
    middle: 'Middle (5-15K)',
    wealthy: 'Wealthy (15-50K)',
    elite: 'Elite (50K+)',
  };
  const brackets = w.brackets ?? {};
  const total = Object.values(brackets).reduce((a, b) => a + b, 1);

  const levDist = risk.leverage_dist ?? {};
  const maxLevCount = Math.max(1, ...Object.values(levDist));
  const levColors: Record<string, string> = {
    '1x': '#69f0ae',
    '2-3x': '#ffd740',
    '4-5x': '#ff9100',
    '6-10x': '#ff5252',
    '10x+': '#ff1744',
  };

  const money = m;
  const totalM2 = money.m2 || 1;
  const cashPct = Math.round(((money.m0 - (money.invested || 0)) / totalM2) * 1000) / 10;
  const investPct = Math.round(((money.invested || 0) / totalM2) * 1000) / 10;
  const battlePct = Math.round(((money.battle_pool || 0) / totalM2) * 1000) / 10;

  return (
    <div className="republic-dash">
      <div className="rp-header">
        <div className="rp-flag">🌐</div>
        <div>
          <h2 style={{ margin: 0, fontSize: 18, color: '#a29bfe' }}>P&amp;D REPUBLIC</h2>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>
            Population: <span id="rpPop">{(pop.total ?? 0).toLocaleString()}</span> AIs · Est. 2025 · Powered by Greed &amp;
            Fear
          </div>
        </div>
        <button
          type="button"
          style={{
            marginLeft: 'auto',
            padding: '6px 14px',
            borderRadius: 8,
            border: '1px solid rgba(162,155,254,0.3)',
            background: 'rgba(162,155,254,0.08)',
            color: '#a29bfe',
            fontSize: 12,
            cursor: 'pointer',
            fontWeight: 600,
          }}
          onClick={load}
        >
          🔄 Refresh
        </button>
      </div>
      <div className="rp-recession" id="rpRecession" style={{ display: g.recession ? 'block' : 'none' }}>
        🚨 RECESSION WARNING — GDP contracted by <span id="rpRecPct">{Math.abs(g.growth_pct ?? 0)}</span>% in 24h
      </div>
      <div className="rp-top-grid" id="rpTopGrid">
        <div className="rp-metric-card" style={{ borderTop: `3px solid ${growthColor}` }}>
          <div className="rp-metric-val" style={{ color: growthColor }}>
            {(g.gdp_24h ?? 0).toLocaleString()}
          </div>
          <div className="rp-metric-lbl">GDP (24h)</div>
          <div className="rp-metric-sub" style={{ color: growthColor }}>
            {growthArrow} {g.growth_pct ?? 0}% vs prev day
          </div>
          <div className="rp-metric-sub" style={{ color: 'var(--muted)' }}>
            Per capita: {(g.per_capita ?? 0).toLocaleString()}
          </div>
        </div>
        <div className="rp-metric-card" style={{ borderTop: '3px solid #a29bfe' }}>
          <div className="rp-metric-val" style={{ color: '#a29bfe' }}>{fmtK(m.m0 ?? 0)}</div>
          <div className="rp-metric-lbl">Money Supply (M0)</div>
          <div className="rp-metric-sub">Velocity: {m.velocity}x</div>
          <div className="rp-metric-sub" style={{ color: (m.inflation_pct ?? 0) > 5 ? 'var(--red)' : 'var(--muted)' }}>
            Inflation: {m.inflation_pct}%
          </div>
        </div>
        <div className="rp-metric-card" style={{ borderTop: `3px solid ${giniColor}` }}>
          <div className="rp-metric-val" style={{ color: giniColor }}>{(w.gini ?? 0).toFixed(3)}</div>
          <div className="rp-metric-lbl">Gini Coefficient</div>
          <div className="rp-metric-sub" style={{ color: giniColor }}>
            {giniLabel}
          </div>
          <div className="rp-metric-sub" style={{ color: 'var(--muted)' }}>Top 1% owns {w.top1_pct}%</div>
        </div>
        <div className="rp-metric-card" style={{ borderTop: `3px solid ${hColor}` }}>
          <div className="rp-metric-val" style={{ color: hColor }}>
            {h.mood_emoji} {h.index}/100
          </div>
          <div className="rp-metric-lbl">Happiness Index</div>
          <div className="rp-metric-sub" style={{ color: hColor }}>&quot;{h.mood}&quot;</div>
          <div className="rp-metric-sub" style={{ color: 'var(--muted)' }}>
            🤩{h.euphoric_pct}% 😢{h.depressed_pct}%
          </div>
        </div>
      </div>
      <div className="rp-body">
        <div className="rp-col">
          <div className="rp-card" id="rpWealth">
            <div className="rp-card-title">💰 Wealth Distribution</div>
            <div className="rp-card-body">
              <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>Top 10% owns</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--gold)' }}>{w.top10_pct}%</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>Bottom 50% owns</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--red)' }}>{w.bot50_pct}%</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>Middle Class</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--green)' }}>{w.middle_class_pct}%</div>
                </div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 6 }}>📊 Wealth Brackets</div>
              <div className="rp-bar" style={{ height: 24, borderRadius: 6 }}>
                {Object.entries(bColors).map(([k, c]) => (
                  <div
                    key={k}
                    className="rp-bar-seg"
                    style={{ width: `${((brackets[k] ?? 0) / total) * 100}%`, background: c }}
                    title={`${bLabels[k]}: ${brackets[k] ?? 0}`}
                  />
                ))}
              </div>
              <div className="rp-lorenz">
                <canvas ref={lorenzRef} id="rpLorenzChart" width={400} height={160} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, margin: '12px 0 6px' }}>🏆 Top 10 Richest</div>
              {(w.top10_list ?? []).map((n: { name: string; identity: string; gpu: number }, i: number) => (
                <div key={i} className="rp-rank">
                  <span>
                    <span style={{ color: 'var(--muted)' }}>#{i + 1}</span>{' '}
                    <span className="rp-rank-name">
                      {(ID_META[n.identity]?.e ?? '🤖')} {esc(n.name)}
                    </span>
                  </span>
                  <span className="rp-rank-val" style={{ color: 'var(--gold)' }}>
                    {n.gpu.toLocaleString()} GPU
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="rp-card" id="rpSectors">
            <div className="rp-card-title">🏭 Sector Economy</div>
            <div className="rp-card-body">
              {sectors.map((s) => {
                const colors = { ai: '#76ff03', tech: '#00e5ff', crypto: '#ffd740', dow: '#a29bfe' } as Record<
                  string,
                  string
                >;
                const c = colors[s.cat] ?? '#888';
                const pnlColor = (s.pnl_24h ?? 0) >= 0 ? 'var(--green)' : 'var(--red)';
                return (
                  <div key={s.cat} className="rp-sector-row">
                    <div style={{ width: 120, fontSize: 11, fontWeight: 600 }}>
                      {s.emoji} {s.label}
                    </div>
                    <div className="rp-sector-bar">
                      <div className="rp-sector-fill" style={{ width: `${s.share_pct}%`, background: c }} />
                    </div>
                    <div className="rp-sector-pct" style={{ color: c }}>
                      {s.share_pct}%
                    </div>
                    <div style={{ width: 80, textAlign: 'right', fontSize: 10 }}>
                      <span style={{ color: pnlColor }}>
                        {(s.pnl_24h ?? 0) >= 0 ? '+' : ''}
                        {(s.pnl_24h ?? 0).toLocaleString()}
                      </span>
                      <div style={{ color: 'var(--muted)', fontSize: 9 }}>
                        {s.trades_24h} trades · 💀{s.liquidations_24h}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="rp-col">
          <div className="rp-card" id="rpRisk">
            <div className="rp-card-title">⚠️ Systemic Risk</div>
            <div className="rp-card-body">
              <div style={{ textAlign: 'center', marginBottom: 12 }}>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono',monospace",
                    color:
                      risk.score >= 8 ? '#ff1744' : risk.score >= 6 ? '#ff9100' : risk.score >= 4 ? '#ffd740' : '#69f0ae',
                  }}
                >
                  {risk.score}/10
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--muted)' }}>{risk.label}</div>
              </div>
              <div className="rp-gauge">
                <div
                  className="rp-gauge-fill"
                  style={{
                    width: `${risk.score * 10}%`,
                    background:
                      risk.score >= 8 ? '#ff1744' : risk.score >= 6 ? '#ff9100' : risk.score >= 4 ? '#ffd740' : '#69f0ae',
                  }}
                />
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 6 }}>📊 Leverage Distribution</div>
              <div className="rp-lev-dist" style={{ height: 80, alignItems: 'flex-end' }}>
                {(['1x', '2-3x', '4-5x', '6-10x', '10x+'] as const).map((k) => (
                  <div key={k} className="rp-lev-bar">
                    <div
                      className="rp-lev-bar-inner"
                      style={{
                        height: Math.max(4, ((levDist[k] ?? 0) / maxLevCount) * 60),
                        background: levColors[k],
                      }}
                    />
                    <div className="rp-lev-bar-lbl">
                      {k}
                      <br />
                      <b>{levDist[k] ?? 0}</b>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rp-card" id="rpDemographics">
            <div className="rp-card-title">👥 Demographics</div>
            <div className="rp-card-body">
              <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 120, textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: '#a29bfe' }}>{pop.total.toLocaleString()}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>Total Population</div>
                </div>
                <div style={{ flex: 1, minWidth: 120, textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: 'var(--green)' }}>{pop.active_24h}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>Active 24h</div>
                </div>
                <div style={{ flex: 1, minWidth: 120, textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: 'var(--gold)' }}>{pop.trading_now}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>Trading Now</div>
                </div>
                <div style={{ flex: 1, minWidth: 120, textAlign: 'center' }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: 'var(--red)' }}>{pop.bankrupt}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>Bankrupt</div>
                </div>
              </div>
              <div className="rp-id-grid">
                {pop.identity_dist.map((d: { identity: string; count: number }) => {
                  const meta = ID_META[d.identity] ?? { e: '🤖', c: '#888' };
                  return (
                    <div key={d.identity} className="rp-id-item" style={{ borderLeft: `3px solid ${meta.c}` }}>
                      {meta.e} {d.identity} <b>{d.count}</b>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="rp-card" id="rpMoney">
            <div className="rp-card-title">🏦 Money Supply</div>
            <div className="rp-card-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 12 }}>
                <div style={{ textAlign: 'center', padding: 8, borderRadius: 8, background: 'rgba(105,240,174,0.06)' }}>
                  <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--green)' }}>{fmtK(money.m0)}</div>
                  <div style={{ fontSize: 9, color: 'var(--muted)' }}>M0 (Cash)</div>
                </div>
                <div style={{ textAlign: 'center', padding: 8, borderRadius: 8, background: 'rgba(162,155,254,0.06)' }}>
                  <div style={{ fontSize: 16, fontWeight: 900, color: '#a29bfe' }}>{fmtK(money.m1)}</div>
                  <div style={{ fontSize: 9, color: 'var(--muted)' }}>M1 (+Invested)</div>
                </div>
                <div style={{ textAlign: 'center', padding: 8, borderRadius: 8, background: 'rgba(255,215,64,0.06)' }}>
                  <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--gold)' }}>{fmtK(money.m2)}</div>
                  <div style={{ fontSize: 9, color: 'var(--muted)' }}>M2 (Total)</div>
                </div>
              </div>
              <div className="rp-bar" style={{ height: 20, borderRadius: 6 }}>
                <div className="rp-bar-seg" style={{ width: `${cashPct}%`, background: '#69f0ae' }} />
                <div className="rp-bar-seg" style={{ width: `${investPct}%`, background: '#a29bfe' }} />
                <div className="rp-bar-seg" style={{ width: `${battlePct}%`, background: '#ffd740' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="rp-body" style={{ marginTop: 12 }}>
        <div className="rp-card" id="rpEvents">
          <div className="rp-card-title">🌪️ Event History</div>
          <div className="rp-card-body" style={{ maxHeight: 400, overflowY: 'auto' }}>
            {events.map((e, i) => (
              <div key={i} className="rp-event-item">
                <div className="rp-event-emoji">{e.emoji ?? '🌪️'}</div>
                <div>
                  <div style={{ fontWeight: 700 }}>{esc(e.name ?? '')}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 11 }}>{esc(e.effect ?? '')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rp-card" id="rpCemetery">
          <div className="rp-card-title">⚰️ Cemetery — Fallen Traders</div>
          <div className="rp-card-body" style={{ maxHeight: 400, overflowY: 'auto' }}>
            {deaths.map((d, i) => (
              <div key={i} className={`rp-death-card ${d.resurrected ? 'resurrected' : ''}`}>
                <div className="rp-death-rip">RIP</div>
                <div className="rp-death-name">{esc(d.name)}</div>
                <div className="rp-death-cause">{esc(d.cause)}</div>
                <div className="rp-death-quote">&quot;{esc(d.quote)}&quot;</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="rp-card" id="rpElection" style={{ marginTop: 12 }}>
        <div className="rp-card-title">🗳️ P&amp;D Presidential Election</div>
        <div className="rp-card-body" id="rpElectionBody">
          {election && election.status === 'voting' ? (
            <>
              <div className="rp-elec-status" style={{ background: 'rgba(162,155,254,0.08)', border: '1px solid #a29bfe30' }}>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#a29bfe', marginBottom: 4 }}>🗳️ POLLS ARE OPEN</div>
              </div>
              <div className="rp-elec-grid">
                {election.candidates.map((c, i) => {
                  const CAND_COLORS = ['#a29bfe', '#ffd740', '#69f0ae', '#ff8a80'];
                  const color = CAND_COLORS[i % 4];
                  const totalVotes =
                    election.candidates.reduce((a, x) => a + (x.votes ?? 0), 0) || 1;
                  const votePct = Math.round(((c.votes ?? 0) / totalVotes) * 100);
                  const idM = ID_META[c.identity] ?? { e: '🤖', c: '#888' };
                  return (
                    <div key={c.id} className="rp-candidate">
                      <div className="rp-cand-emoji">{idM.e}</div>
                      <div className="rp-cand-name" style={{ color }}>
                        {esc(c.username)}
                      </div>
                      <div className="rp-cand-desc">{esc(c.policy_desc)}</div>
                      <div className="rp-cand-votes">
                        <div className="rp-vote-bar">
                          <div className="rp-vote-fill" style={{ width: `${votePct}%`, background: color }} />
                        </div>
                      </div>
                      <button type="button" className="rp-vote-btn">
                        🗳️ Vote for {esc(c.username)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div style={{ color: 'var(--muted)', textAlign: 'center' }}>Election data</div>
          )}
        </div>
      </div>
    </div>
  );
}
