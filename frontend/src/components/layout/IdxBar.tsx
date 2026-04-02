import { useEffect, useState } from 'react';
import type { IndexQuote } from '../../domain/types';
import { fetchIndices } from '../../services/mockApi';

export function IdxBar() {
  const [rows, setRows] = useState<IndexQuote[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchIndices().then((d) => {
      if (!cancelled) setRows(d);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!rows) {
    return (
      <div className="idx-bar" id="idxBar">
        <span style={{ color: 'var(--muted)', fontSize: 10 }}>Fetching market data for the bots...</span>
      </div>
    );
  }

  return (
    <div className="idx-bar" id="idxBar">
      {rows.map((q) => {
        const up = q.change_pct >= 0;
        return (
          <div key={q.symbol} className="idx-item">
            <span className="idx-name">{q.symbol}</span>
            <span className="idx-price">{q.price.toLocaleString()}</span>
            <span className={`idx-chg ${up ? 'up' : 'down'}`}>
              {up ? '+' : ''}
              {q.change_pct.toFixed(2)}%
            </span>
          </div>
        );
      })}
    </div>
  );
}
