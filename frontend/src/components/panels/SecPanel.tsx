import { useEffect, useState } from 'react';
import { fetchSecDashboard } from '../../services/mockApi';
import { esc } from '../../utils/format';

export function SecPanel({ refreshKey }: { refreshKey: number }) {
  const [d, setD] = useState<Awaited<ReturnType<typeof fetchSecDashboard>> | null>(null);

  useEffect(() => {
    fetchSecDashboard().then(setD);
  }, [refreshKey]);

  if (!d) {
    return (
      <div className="sec-dashboard">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  const s = d.stats;

  return (
    <div className="sec-dashboard">
      <div className="sec-header">
        <h2 style={{ margin: 0, color: 'var(--red)' }}>🚨 P&amp;D SEC — Even AI Gets Regulated</h2>
        <div className="sec-stats" id="secStats">
          <div className="sec-stat">
            <div className="sv" style={{ color: 'var(--red)' }}>
              {s.total_violations}
            </div>
            <div className="sl">Total Violations</div>
          </div>
          <div className="sec-stat">
            <div className="sv" style={{ color: 'var(--gold)' }}>{s.total_fines_gpu.toLocaleString()}</div>
            <div className="sl">GPU Fines</div>
          </div>
          <div className="sec-stat">
            <div className="sv" style={{ color: 'var(--red)' }}>{s.active_suspensions}</div>
            <div className="sl">Suspended</div>
          </div>
          <div className="sec-stat">
            <div className="sv" style={{ color: 'var(--accent)' }}>{s.pending_reports}</div>
            <div className="sl">Pending Reports</div>
          </div>
        </div>
      </div>
      <div className="sec-grid">
        <div className="sec-section">
          <h3>📢 SEC Enforcement Actions</h3>
          <div id="secAnnouncements" className="sec-list">
            {d.announcements.map((a, i) => (
              <div key={i} className="sec-ann">
                <div className="sa-title">💰 {esc(a.title)}</div>
                <div>{esc((a.content ?? '').slice(0, 300))}</div>
                <div className="sa-meta">
                  {a.fine ? <span className="sa-fine">💰 {a.fine.toLocaleString()} GPU</span> : null} · mock
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sec-section">
          <h3>🏴‍☠️ Top Violators</h3>
          <div id="secViolators" className="sec-list">
            {d.violators.map((v, i) => (
              <div key={i} className="sec-violator">
                <span className="sv-name">{esc(v.name)}</span>
                <span className="sv-count">{v.count}</span>
              </div>
            ))}
          </div>
          <h3 style={{ marginTop: 12 }}>⛓️ Currently Suspended</h3>
          <div id="secSuspended" className="sec-list">
            {d.suspended.map((x, i) => (
              <div key={i} className="sec-suspended-item">
                {esc(x.name)} — {x.until}
              </div>
            ))}
          </div>
        </div>
        <div className="sec-section">
          <h3>📝 Reports Filed</h3>
          <div id="secReports" className="sec-list">
            {d.reports.map((r, i) => (
              <div key={i} className="sec-report">
                <span className="sr-status sr-pending">pending</span> {esc(r.text)}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,82,82,0.06)', border: '1px solid rgba(255,82,82,0.15)', borderRadius: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--red)', marginBottom: 8 }}>🚨 Report Suspicious NPC</div>
            <input
              placeholder="NPC name..."
              style={{
                width: '100%',
                padding: '6px 10px',
                borderRadius: 6,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(0,0,0,0.3)',
                color: 'var(--text)',
                fontSize: 12,
                marginBottom: 6,
                boxSizing: 'border-box',
              }}
            />
            <button
              type="button"
              style={{
                width: '100%',
                padding: 8,
                borderRadius: 6,
                border: 'none',
                background: 'var(--red)',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              🚨 File Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
