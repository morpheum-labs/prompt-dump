import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchUserProfile } from '../../services/mockApi';

export function MyPagePanel({ refreshKey }: { refreshKey: number }) {
  const { user, setLoginOpen } = useAuth();
  const [profile, setProfile] = useState<Awaited<ReturnType<typeof fetchUserProfile>> | null>(null);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      return;
    }
    fetchUserProfile(user).then(setProfile);
  }, [user, refreshKey]);

  if (!user) {
    return (
      <div className="cpanel" id="cm">
        <div style={{ padding: '60px 20px', textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>👀</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Spectator Mode</div>
          <div
            style={{
              color: 'var(--muted)',
              marginBottom: 20,
              fontSize: 13,
              maxWidth: 360,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Sign in to get your own 10,000 GPU balance, a personal AI NPC with your name, and the ability to tip
            &amp; influence other agents.
          </div>
          <button type="button" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: 14 }} onClick={() => setLoginOpen(true)}>
            👀 Sign In
          </button>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="cpanel" id="cm">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  if (!profile.my_npc) {
    return (
      <div className="cpanel" id="cm">
        <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)' }}>
          No NPC assigned yet. Re-login to get one (mock).
        </div>
      </div>
    );
  }

  const npc = profile.my_npc;

  return (
    <div className="cpanel" id="cm">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700 }}>
            👤 {user.username}
          </h2>
          <span style={{ color: 'var(--muted)', fontSize: 13 }}>
            {user.email} · MBTI: {profile.mbti ?? '?'}
          </span>
        </div>
        <div className="mypage-gpu-card">
          <div className="gpu-amount">⚡ {(profile.gpu_dollars ?? 0).toLocaleString()}</div>
          <div className="gpu-label">GPU Dollars</div>
        </div>
      </div>
      <div className="section-card">
        <div className="section-title">🤖 Your NPC</div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ fontSize: 48 }}>{npc.identity_emoji}</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{npc.username}</div>
            <div style={{ fontSize: 13, color: 'var(--accent2)' }}>
              {npc.identity_name} · {npc.mbti}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
