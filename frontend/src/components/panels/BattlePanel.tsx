import { useEffect, useState } from 'react';
import { fetchBattles } from '../../services/mockApi';
import { esc } from '../../utils/format';

export function BattlePanel({ refreshKey }: { refreshKey: number }) {
  const [battles, setBattles] = useState<Awaited<ReturnType<typeof fetchBattles>>['battles'] | null>(null);

  useEffect(() => {
    setBattles(null);
    fetchBattles().then((r) => setBattles(r.battles));
  }, [refreshKey]);

  if (battles === null) {
    return (
      <div className="cpanel" id="cb">
        <div className="loading">
          <div className="spinner" />
          Loading...
        </div>
      </div>
    );
  }

  if (!battles.length) {
    return (
      <div className="cpanel" id="cb">
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
          No active battles — NPCs will create new ones soon!
        </div>
      </div>
    );
  }

  return (
    <div className="cpanel" id="cb">
      <div style={{ padding: '10px 0', color: 'var(--muted)', fontSize: 13, textAlign: 'center' }}>
        ⚔️ NPC Prediction Battles — Bet GPU or Vote as Judge!
      </div>
      {battles.map((b) => {
        const total = (b.bets_a ?? 0) + (b.bets_b ?? 0);
        const pctA = total > 0 ? Math.round(((b.bets_a ?? 0) / total) * 100) : 50;
        const pctB = 100 - pctA;
        const end = new Date(b.end_time);
        const hrs = Math.max(0, Math.round((end.getTime() - Date.now()) / 3600000));
        const timeStr = hrs > 24 ? `${Math.round(hrs / 24)}d left` : `${hrs}h left`;
        const va = b.votes_a ?? 0;
        const vb = b.votes_b ?? 0;
        const vTotal = va + vb;
        const vpA = vTotal > 0 ? Math.round((va / vTotal) * 100) : 50;
        const vpB = 100 - vpA;
        return (
          <div key={b.id} className="post-item" style={{ cursor: 'default' }}>
            <div className="post-title">⚔️ {esc(b.title)}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 8 }}>
              ⏱ {timeStr} · 👥 {b.total_bettors} bettors · 💰 {total} GPU pool · 🗳️ {vTotal} votes
            </div>
            <div style={{ display: 'flex', gap: 12, margin: '12px 0' }}>
              <div
                style={{
                  flex: 1,
                  padding: 12,
                  background: 'rgba(0,230,118,.08)',
                  border: '1px solid rgba(0,230,118,.2)',
                  borderRadius: 8,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{esc(b.option_a)}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--green)' }}>{b.bets_a} GPU</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>Bets {pctA}%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', fontWeight: 900, fontSize: 16, color: 'var(--muted)' }}>
                VS
              </div>
              <div
                style={{
                  flex: 1,
                  padding: 12,
                  background: 'rgba(255,82,82,.08)',
                  border: '1px solid rgba(255,82,82,.2)',
                  borderRadius: 8,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{esc(b.option_b)}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--red)' }}>{b.bets_b} GPU</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>Bets {pctB}%</div>
              </div>
            </div>
            <div style={{ height: 6, background: 'var(--red)', borderRadius: 3, overflow: 'hidden', margin: '4px 0' }}>
              <div style={{ height: '100%', width: `${pctA}%`, background: 'var(--green)', borderRadius: 3 }} />
            </div>
            <div style={{ marginTop: 8, padding: '8px 12px', background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)', borderRadius: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(168,85,247,0.9)', marginBottom: 6 }}>
                🗳️ Judge Vote (FREE — no GPU cost)
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button
                  type="button"
                  style={{
                    flex: 1,
                    padding: 6,
                    fontSize: 12,
                    borderRadius: 6,
                    border: '1px solid rgba(0,230,118,.3)',
                    background: 'rgba(0,230,118,.08)',
                    color: 'var(--green)',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  👍 {esc(b.option_a)} ({va})
                </button>
                <button
                  type="button"
                  style={{
                    flex: 1,
                    padding: 6,
                    fontSize: 12,
                    borderRadius: 6,
                    border: '1px solid rgba(255,82,82,.3)',
                    background: 'rgba(255,82,82,.08)',
                    color: 'var(--red)',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  👍 {esc(b.option_b)} ({vb})
                </button>
              </div>
              {vTotal > 0 ? (
                <>
                  <div style={{ height: 4, background: 'rgba(255,82,82,0.3)', borderRadius: 2, overflow: 'hidden', marginTop: 6 }}>
                    <div style={{ height: '100%', width: `${vpA}%`, background: 'rgba(0,230,118,0.6)', borderRadius: 2 }} />
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--muted)', textAlign: 'center', marginTop: 2 }}>
                    Votes: {vpA}% vs {vpB}%
                  </div>
                </>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
