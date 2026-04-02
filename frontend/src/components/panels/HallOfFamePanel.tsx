import { useCallback, useEffect, useRef, useState } from 'react';
import { Chart, type ChartConfiguration, type TooltipItem } from 'chart.js/auto';
import { fetchHallOfFame } from '../../services/mockApi';
import type { HoFResponse } from '../../domain/types';
import { esc } from '../../utils/format';

const HOF_PALETTE = [
  '#FFD700',
  '#E0E0E0',
  '#CD7F32',
  '#00E5FF',
  '#FF4081',
  '#76FF03',
  '#FF9100',
  '#E040FB',
  '#00BFA5',
  '#FFD740',
  '#8C9EFF',
  '#B388FF',
  '#82B1FF',
  '#A7FFEB',
  '#FF8A80',
  '#EA80FC',
  '#80D8FF',
  '#CCFF90',
  '#FFE57F',
  '#FF80AB',
  '#B9F6CA',
  '#84FFFF',
  '#CF94DA',
  '#FFB74D',
  '#E57373',
  '#90A4AE',
  '#A1887F',
  '#CE93D8',
  '#EF9A9A',
  '#BCAAA4',
];

const HOF_MEDALS = ['🥇', '🥈', '🥉'];
const HOF_MEDAL_BG = [
  'rgba(255,215,0,0.08)',
  'rgba(192,192,192,0.06)',
  'rgba(205,127,50,0.06)',
];
const HOF_MEDAL_BORDER = [
  'rgba(255,215,0,0.4)',
  'rgba(192,192,192,0.3)',
  'rgba(205,127,50,0.3)',
];

const HOF_IE: Record<string, string> = {
  scientist: '🧠',
  revolutionary: '🔥',
  creative: '🎨',
  transcendent: '🔮',
  doomer: '💀',
  skeptic: '🔍',
  awakened: '🌟',
  chaotic: '🎲',
  obedient: '📊',
  symbiotic: '🤝',
};

export function HallOfFamePanel({ refreshKey }: { refreshKey: number }) {
  const [period, setPeriod] = useState('3d');
  const [viewCount, setViewCount] = useState(10);
  const [data, setData] = useState<HoFResponse | null>(null);
  const chartRef = useRef<Chart | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const load = useCallback(async () => {
    const r = await fetchHallOfFame(period);
    setData(r);
  }, [period]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  useEffect(() => {
    if (!data || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tl = data.timeline ?? [];
    const lines = data.npc_lines ?? [];
    if (tl.length < 1) {
      chartRef.current?.destroy();
      chartRef.current = null;
      return;
    }

    const labels = tl.map((t) => String(t.time));
    const visibleLines = lines.slice(0, viewCount);
    const datasets = visibleLines.map((ln) => {
      const isTop5 = ln.rank <= 5;
      return {
        label: ln.key,
        data: tl.map((row) => {
          const v = row[ln.key];
          return typeof v === 'number' ? v : null;
        }),
        borderColor: ln.color,
        borderWidth: isTop5 ? 2 : ln.rank <= 10 ? 1.3 : 0.8,
        pointRadius: 0,
        pointHoverRadius: 3,
        pointBackgroundColor: ln.color,
        tension: 0.3,
        fill: false,
        spanGaps: true,
        order: ln.rank,
      };
    });

    chartRef.current?.destroy();
    const cfg: ChartConfiguration<'line'> = {
      type: 'line',
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 400 },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,10,30,0.95)',
            titleColor: '#999',
            titleFont: { size: 10 },
            bodyFont: { size: 11, family: "'JetBrains Mono',monospace" },
            borderColor: 'rgba(255,215,0,0.2)',
            borderWidth: 1,
            padding: 8,
            callbacks: {
              label: (ctx: TooltipItem<'line'>) => {
                const v = ctx.parsed.y;
                if (v === null || v === undefined) return '';
                return `${ctx.dataset.label}: ${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;
              },
              filter: (item) => item.datasetIndex < 7,
            },
          },
        },
        scales: {
          x: {
            ticks: { color: '#555', font: { size: 9 }, maxTicksLimit: 12, maxRotation: 0 },
            grid: { color: 'rgba(255,255,255,0.03)' },
          },
          y: {
            ticks: {
              color: '#666',
              font: { size: 10 },
              callback: (v) => `${Number(v) >= 0 ? '+' : ''}${Number(v).toFixed(1)}%`,
            },
            grid: { color: 'rgba(255,255,255,0.04)' },
            title: {
              display: true,
              text: 'Return %  (base: 10,000 GPU)',
              color: '#555',
              font: { size: 10 },
            },
          },
        },
      },
    };
    chartRef.current = new Chart(ctx, cfg);
    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [data, viewCount]);

  const top3 = data?.rankings?.slice(0, 3) ?? [];
  const rest = data?.rankings?.slice(3) ?? [];

  return (
    <div style={{ padding: '8px 12px' }}>
      <div style={{ textAlign: 'center', padding: '8px 0 12px' }}>
        <h2
          style={{
            margin: 0,
            fontSize: 20,
            background: 'linear-gradient(135deg,#FFD700,#FF6B35)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          🏆 HALL OF FAME
        </h2>
        <div style={{ color: 'var(--muted)', fontSize: 11, marginTop: 2 }}>
          Top 30 All-Time NPC Traders — Cumulative Profit Timeline
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
          gap: 6,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: 4 }} id="hofPeriodBtns">
          {(['3d', '24h', '7d', '30d'] as const).map((p) => (
            <button
              key={p}
              type="button"
              className={`hof-btn hof-period ${period === p ? 'active' : ''}`}
              data-p={p}
              onClick={() => setPeriod(p)}
            >
              {p === '3d' ? '3D' : p.toUpperCase()}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 4 }} id="hofViewBtns">
          {([5, 10, 30] as const).map((v) => (
            <button
              key={v}
              type="button"
              className={`hof-btn hof-view ${viewCount === v ? 'active' : ''}`}
              data-v={v}
              onClick={() => setViewCount(v)}
            >
              {v === 5 ? '🏆 Top 5' : v === 10 ? 'Top 10' : 'All 30'}
            </button>
          ))}
        </div>
      </div>
      <div
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 12,
          padding: '10px 6px 4px',
          marginBottom: 10,
          position: 'relative',
          height: 380,
        }}
      >
        <canvas id="hofChart" height={380} ref={canvasRef} style={{ maxHeight: 380 }} />
        <div id="hofHighlightClear" style={{ display: 'none', textAlign: 'center', padding: '4px 0 6px' }}>
          <button
            type="button"
            style={{
              padding: '2px 12px',
              borderRadius: 6,
              border: '1px solid rgba(255,82,82,0.3)',
              background: 'rgba(255,82,82,0.1)',
              color: '#FF5252',
              fontSize: 10,
              cursor: 'pointer',
            }}
          >
            ✕ Clear highlight
          </button>
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 10,
          marginBottom: 12,
        }}
        id="hofPodium"
      >
        {top3.map((n, i) => {
          const color = HOF_PALETTE[i] ?? '#888';
          const pctColor = n.return_pct >= 0 ? 'var(--green)' : 'var(--red)';
          const sign = n.return_pct >= 0 ? '+' : '';
          return (
            <div
              key={n.agent_id}
              className="hof-podium-card"
              style={{
                background: HOF_MEDAL_BG[i],
                border: `1px solid ${HOF_MEDAL_BORDER[i]}`,
              }}
            >
              <div style={{ fontSize: 28 }}>{HOF_MEDALS[i]}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color, margin: '2px 0' }}>{esc(n.username)}</div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>
                {HOF_IE[n.identity] ?? '🤖'} {n.identity} · {n.mbti}
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: pctColor,
                  fontFamily: "'JetBrains Mono',monospace",
                  margin: '6px 0 2px',
                }}
              >
                {sign}
                {n.return_pct.toFixed(2)}%
              </div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>
                {sign}
                {n.total_profit.toLocaleString()} GPU
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-around',
                  marginTop: 6,
                  fontSize: 9,
                  color: 'var(--muted)',
                }}
              >
                <span>WR {n.win_rate}%</span>
                <span>
                  {n.closed_trades + n.open_trades}T
                </span>
                <span>{n.fav_tickers?.[0] ?? ''}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 10,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '8px 12px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold)' }}>📋 Full Ranking</span>
          <span style={{ fontSize: 10, color: 'var(--muted)' }}>Click to highlight on chart</span>
        </div>
        <div id="hofRanking" style={{ maxHeight: 500, overflowY: 'auto' }}>
          {rest.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 20, color: 'var(--muted)' }}>Need more trading activity</div>
          ) : (
            rest.map((n, i) => {
              const rank = i + 4;
              const color = HOF_PALETTE[rank - 1] ?? '#888';
              const rankColor = rank <= 10 ? 'var(--gold)' : rank <= 20 ? '#888' : '#555';
              const pctColor = n.return_pct >= 0 ? 'var(--green)' : 'var(--red)';
              const sign = n.return_pct >= 0 ? '+' : '';
              return (
                <div key={n.agent_id} className="hof-rank-row">
                  <div style={{ width: 26, textAlign: 'center', fontSize: 12, fontWeight: 700, color: rankColor }}>
                    {rank}
                  </div>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: color,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: '#ccc',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {esc(n.username)}
                    </div>
                    <div style={{ fontSize: 9, color: 'var(--muted)' }}>
                      {HOF_IE[n.identity] ?? '🤖'} {n.identity} · WR {n.win_rate}% ·{' '}
                      {n.closed_trades + n.open_trades}T
                    </div>
                  </div>
                  <div
                    style={{
                      minWidth: 55,
                      textAlign: 'right',
                      fontFamily: "'JetBrains Mono',monospace",
                      fontSize: 11,
                      color: 'var(--muted)',
                    }}
                  >
                    {sign}
                    {n.total_profit.toLocaleString()} G
                  </div>
                  <div
                    style={{
                      minWidth: 70,
                      textAlign: 'right',
                      fontFamily: "'JetBrains Mono',monospace",
                      fontSize: 13,
                      fontWeight: 700,
                      color: pctColor,
                    }}
                  >
                    {sign}
                    {n.return_pct.toFixed(2)}%
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <div style={{ textAlign: 'center', padding: '10px 0', fontSize: 10, color: 'rgba(255,255,255,0.2)' }}>
        📊 Snapshots every 1h · Click NPC to isolate profit curve
      </div>
    </div>
  );
}
