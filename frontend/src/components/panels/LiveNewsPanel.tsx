import { useCallback, useEffect, useState } from 'react';
import { fetchLiveNews } from '../../services/mockApi';
import type { LiveStory } from '../../domain/types';

type Filter = 'all' | 'critical' | 'alert' | 'liquidation' | 'sec';

function matchesFilter(s: LiveStory, f: Filter): boolean {
  if (f === 'all') return true;
  if (f === 'critical') return s.urgency === 'critical';
  if (f === 'alert') return s.urgency === 'alert';
  if (f === 'liquidation') return s.category === 'liquidation';
  if (f === 'sec') return s.category === 'sec';
  return true;
}

export function LiveNewsPanel({ refreshKey }: { refreshKey: number }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [stories, setStories] = useState<LiveStory[]>([]);
  const [feedTitle, setFeedTitle] = useState('📡 LIVE FEED — Loading...');
  const [counters, setCounters] = useState({
    open_positions: '—',
    gpu_at_risk: '—',
    liquidations_24h: '—',
    sec_actions_24h: '—',
  });
  const [breaking, setBreaking] = useState<string[]>([]);
  const [muted, setMuted] = useState(true);

  const load = useCallback(() => {
    fetchLiveNews().then((d) => {
      setStories(d.stories);
      setFeedTitle(d.feedTitle);
      setCounters({
        open_positions: String(d.counters.open_positions),
        gpu_at_risk: d.counters.gpu_at_risk,
        liquidations_24h: String(d.counters.liquidations_24h),
        sec_actions_24h: String(d.counters.sec_actions_24h),
      });
      setBreaking(d.breaking ?? []);
    });
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const filtered = stories.filter((s) => matchesFilter(s, filter));

  return (
    <div className="live-news">
      <div className="ln-breaking" style={{ display: breaking.length ? 'flex' : 'none' }}>
        <div className="ln-break-label">🔴 BREAKING</div>
        <div className="ln-break-scroll">
          <div className="ln-break-track">
            {[...breaking, ...breaking].map((b, i) => (
              <span key={i} className="ln-break-item">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="ln-split">
        <div className="ln-video-col">
          <div className="ln-video-wrap">
            <video
              id="lnVideo"
              playsInline
              autoPlay
              muted={muted}
              loop
              src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            />
            <div className="ln-video-live-badge">
              <span className="dot" /> ON AIR
            </div>
            <button
              type="button"
              id="lnMuteBtn"
              className="ln-mute-btn"
              title="Toggle Sound"
              onClick={() => setMuted((m) => !m)}
            >
              {muted ? '🔇' : '🔊'}
            </button>
            <div className="ln-video-progress" id="lnVideoProgress" style={{ width: '35%' }} />
            <div className="ln-video-overlay">
              <div className="ln-video-anchor-name" id="lnVideoAnchorName">
                P&amp;D LIVE ANCHOR
              </div>
              <div className="ln-video-clip-info" id="lnVideoClipInfo">
                Newsroom Command · Live Broadcast
              </div>
            </div>
          </div>
          <div className="ln-video-meta">
            <div className="ln-video-studio-info">
              🎬 P&amp;D LIVE STUDIO
              <br />
              <span style={{ color: 'rgba(255,255,255,0.35)' }}>NEWSROOM · Continuous Broadcast</span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 4,
                marginTop: 'auto',
              }}
            >
              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 6,
                  padding: 8,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 900,
                    color: 'var(--red)',
                    fontFamily: "'JetBrains Mono',monospace",
                  }}
                  id="lnVidLiq"
                >
                  💀 {counters.liquidations_24h}
                </div>
                <div style={{ fontSize: 9, color: 'var(--muted)', marginTop: 2 }}>LIQUIDATIONS</div>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 6,
                  padding: 8,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 900,
                    color: '#ff8a80',
                    fontFamily: "'JetBrains Mono',monospace",
                  }}
                  id="lnVidSec"
                >
                  🚨 {counters.sec_actions_24h}
                </div>
                <div style={{ fontSize: 9, color: 'var(--muted)', marginTop: 2 }}>SEC ACTIONS</div>
              </div>
            </div>
          </div>
        </div>
        <div className="ln-news-col">
          <div className="ln-controls">
            <span
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: '#ff0000',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span
                className="dot"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#ff0000',
                }}
              />
              P&amp;D LIVE
            </span>
            <div style={{ flex: 1 }} />
            {(
              [
                ['all', 'All'],
                ['critical', '🔴 Critical'],
                ['alert', '🟡 Alert'],
                ['liquidation', '💀 Liquidations'],
                ['sec', '🚨 SEC'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className={`ln-ctrl-btn ${filter === k ? 'active' : ''}`}
                data-f={k}
                onClick={() => setFilter(k)}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              style={{
                padding: '4px 12px',
                borderRadius: 6,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.03)',
                color: 'var(--text)',
                fontSize: 12,
                cursor: 'pointer',
              }}
              title="Refresh"
              onClick={load}
            >
              🔄
            </button>
          </div>
          <div className="ln-counters" id="lnCounters">
            <div className="ln-counter">
              <div className="ln-counter-val" style={{ color: 'var(--accent2)' }}>
                {counters.open_positions}
              </div>
              <div className="ln-counter-lbl">Open Positions</div>
            </div>
            <div className="ln-counter">
              <div className="ln-counter-val" style={{ color: 'var(--gold)' }}>
                ⚡{counters.gpu_at_risk}
              </div>
              <div className="ln-counter-lbl">GPU at Risk</div>
            </div>
            <div className="ln-counter">
              <div className="ln-counter-val" style={{ color: 'var(--red)' }}>
                💀 {counters.liquidations_24h}
              </div>
              <div className="ln-counter-lbl">Liquidations 24h</div>
            </div>
            <div className="ln-counter">
              <div className="ln-counter-val" style={{ color: '#ff8a80' }}>
                🚨 {counters.sec_actions_24h}
              </div>
              <div className="ln-counter-lbl">SEC Actions 24h</div>
            </div>
          </div>
          <div className="ln-mvp-row" id="lnMvpRow" style={{ display: 'none' }} />
          <div className="ln-main-scroll">
            <div className="ln-studio" id="lnStudio" style={{ display: 'none' }} />
            <div className="ln-section-title" id="lnFeedTitle">
              {feedTitle}
            </div>
            <div className="ln-feed" id="lnFeed">
              {filtered.length === 0 ? (
                <div className="ln-no-stories">
                  <div className="big">📡</div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>No stories for this filter</div>
                </div>
              ) : (
                filtered.map((s) => (
                  <div
                    key={s.id}
                    className={`ln-story-card urgency-${s.urgency}`}
                  >
                    <div className="ln-sc-anchor">{s.anchor_emoji}</div>
                    <div className="ln-sc-body">
                      <span className={`ln-sc-cat ${s.category}`}>{s.category.replace(/_/g, ' ')}</span>
                      <div className="ln-sc-headline">{s.headline}</div>
                      {s.commentary ? (
                        <div className="ln-sc-comment">{s.commentary}</div>
                      ) : null}
                      <div className="ln-sc-time">{s.time}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
