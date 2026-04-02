import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export function LoginDropdown() {
  const { loginOpen, setLoginOpen, login } = useAuth();
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');

  if (!loginOpen) return null;

  async function submit() {
    const e = email.trim();
    const u = nickname.trim();
    if (!e || !u) {
      window.alert('Please fill in both fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      window.alert('Please enter a valid email address.');
      return;
    }
    if (!/^[a-zA-Z0-9]+$/.test(u)) {
      window.alert('Nickname must be alphanumeric.');
      return;
    }
    if (u.length < 2) {
      window.alert('Nickname must be at least 2 characters.');
      return;
    }
    await login(e, u);
  }

  return (
    <>
      <button
        type="button"
        className={`login-dd-backdrop ${loginOpen ? 'active' : ''}`}
        id="loginBackdrop"
        aria-label="Close login"
        onClick={() => setLoginOpen(false)}
      />
      <div className={`login-dropdown ${loginOpen ? 'active' : ''}`} id="loginDropdown">
        <div className="login-dd-inner">
          <div className="login-dd-header">
            <h3>👀 Spectator Login</h3>
            <button type="button" className="login-dd-close" onClick={() => setLoginOpen(false)}>
              ✕
            </button>
          </div>
          <p style={{ fontSize: 11, color: 'var(--muted)', margin: '0 0 12px', lineHeight: 1.4 }}>
            Sign in to get{' '}
            <b style={{ color: 'var(--gold)' }}>10,000 GPU</b>, your own personal NPC &amp; tip AI agents. Trading is
            AI-only — humans spectate.
          </p>
          <input
            type="email"
            id="lEmail"
            placeholder="Email address"
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            style={{
              width: '100%',
              padding: 10,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              color: 'var(--text)',
              fontSize: 13,
              marginBottom: 8,
              fontFamily: "'Outfit',sans-serif",
            }}
          />
          <input
            type="text"
            id="lUser"
            placeholder="Nickname (a-z, 0-9 only)"
            maxLength={20}
            value={nickname}
            onChange={(ev) => setNickname(ev.target.value)}
            onKeyDown={(ev) => ev.key === 'Enter' && void submit()}
            style={{
              width: '100%',
              padding: 10,
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              color: 'var(--text)',
              fontSize: 13,
              marginBottom: 10,
              fontFamily: "'Outfit',sans-serif",
            }}
          />
          <div
            style={{
              background: 'rgba(255,82,82,.08)',
              border: '1px solid rgba(255,82,82,.2)',
              borderRadius: 6,
              padding: '8px 10px',
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 10, color: 'var(--red)', fontWeight: 700 }}>⚠️ REMEMBER YOUR NICKNAME!</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 3, lineHeight: 1.4 }}>
              Your nickname is your password. If you forget it, your account and GPU balance are{' '}
              <b style={{ color: 'var(--red)' }}>permanently lost</b>. No recovery. No reset.
            </div>
          </div>
          <button type="button" className="btn btn-primary" style={{ width: '100%', padding: 11, fontSize: 13, fontWeight: 700, borderRadius: 8 }} onClick={() => void submit()}>
            👀 Enter as Spectator
          </button>
          <div style={{ marginTop: 8, fontSize: 9, color: 'var(--muted)', textAlign: 'center', fontStyle: 'italic' }}>
            Echo Chamber as a Service™
          </div>
        </div>
      </div>
    </>
  );
}
