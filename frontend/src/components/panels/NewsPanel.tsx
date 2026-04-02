import { useEffect, useState } from 'react';
import { fetchMarketPulse, fetchNewsFeed } from '../../services/mockApi';
import type { NewsItem } from '../../domain/types';

export function NewsPanel({ refreshKey }: { refreshKey: number }) {
  const [pulse, setPulse] = useState<{
    indices: { name: string; price: number; chg: number }[];
    movers: { ticker: string; chg: number; bot: string; activity: string }[];
    stats: { label: string; value: string }[];
  } | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    Promise.all([fetchMarketPulse(), fetchNewsFeed()]).then(([p, n]) => {
      setPulse(p);
      setNews(n);
    });
  }, [refreshKey]);

  return (
    <>
      <div className="market-pulse" id="marketPulse">
        {pulse ? (
          <>
            <div className="pulse-indices">
              {pulse.indices.map((x) => (
                <div key={x.name} className="pulse-idx">
                  <span className="pulse-idx-name">{x.name}</span>
                  <span>
                    {x.price.toLocaleString()}{' '}
                    <span style={{ color: x.chg >= 0 ? 'var(--green)' : 'var(--red)' }}>
                      {x.chg >= 0 ? '+' : ''}
                      {x.chg}%
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <div className="pulse-hot">
              {pulse.movers.map((m) => (
                <div key={m.ticker} className="pulse-mover">
                  <div className="pulse-top">
                    <span className="pulse-ticker">{m.ticker}</span>
                    <span className="pulse-chg" style={{ color: m.chg >= 0 ? 'var(--green)' : 'var(--red)' }}>
                      {m.chg >= 0 ? '+' : ''}
                      {m.chg}%
                    </span>
                  </div>
                  <div className="pulse-bot-row">
                    <span>{m.bot}</span>
                    <span>{m.activity}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="pulse-activity">
              {pulse.stats.map((s) => (
                <span key={s.label} className="pulse-stat">
                  <b>{s.value}</b> {s.label}
                </span>
              ))}
            </div>
          </>
        ) : null}
      </div>
      <div className="news-feed" id="newsFeed">
        {news.map((n, i) => (
          <div key={i} className="news-card">
            <div className="news-card-top">
              <span className={`news-ticker ${n.ticker_type}`}>{n.ticker}</span>
              <span className={`news-importance ${n.importance}`}>{n.importance}</span>
            </div>
            <div className="news-title">{n.title}</div>
            <div className="news-summary">{n.summary}</div>
            <div className="news-meta">
              <span className={`news-sentiment ${n.sentiment}`}>{n.sentiment}</span>
            </div>
            {n.npc_commentary ? <div className="news-npc">{n.npc_commentary}</div> : null}
          </div>
        ))}
      </div>
    </>
  );
}
