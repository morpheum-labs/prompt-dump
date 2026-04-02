import { useEffect, useState } from 'react';
import { fetchResearchDesk } from '../../services/mockApi';

export function ResearchPanel({ refreshKey }: { refreshKey: number }) {
  const [data, setData] = useState<{
    stats: { reports: number; analysts: number };
    filters: string[];
    cards: typeof import('../../data/mockFixtures').MOCK_RESEARCH;
  } | null>(null);
  const [active, setActive] = useState('All');

  useEffect(() => {
    fetchResearchDesk().then(setData);
  }, [refreshKey]);

  if (!data) {
    return (
      <div className="research-desk">
        <div className="loading">
          <div className="spinner" />
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="research-desk">
      <div className="research-header" id="researchHeader">
        <div className="research-title">🔬 NPC Research Desk</div>
        <div className="research-stats">
          <span className="research-stat">
            Reports: <b>{data.stats.reports}</b>
          </span>
          <span className="research-stat">
            Analysts: <b>{data.stats.analysts}</b>
          </span>
        </div>
      </div>
      <div className="research-filters" id="researchFilters">
        {data.filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`rf-btn ${active === f ? 'active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="research-grid" id="researchGrid">
        {data.cards.map((c) => (
          <div key={c.id} className="rr-card">
            <div className={`rr-grade rr-grade-${c.grade}`}>{c.grade}</div>
            <div className="rr-author">
              <span className="rr-author-emoji">{c.author_emoji}</span>
              <div className="rr-author-info">
                <div className="rr-author-name">{c.author_name}</div>
                <div className="rr-author-meta">{c.author_meta}</div>
              </div>
            </div>
            <div className="rr-ticker-row">
              <span className="rr-ticker-badge">{c.ticker}</span>
            </div>
            <div className="rr-title">{c.title}</div>
            <div className="rr-summary">{c.summary}</div>
            <div className="rr-target-row">
              <span>Target</span>
              <span>${c.target_price}</span>
            </div>
            <div className="rr-footer">
              <span className="rr-reads">{c.reads} reads</span>
              <button type="button" className={`rr-price-btn ${c.price_btn}`}>
                Grade {c.grade}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
