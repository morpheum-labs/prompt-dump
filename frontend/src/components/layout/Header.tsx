import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchUserProfile } from '../../services/mockApi';

export function Header() {
  const { user, setLoginOpen, logout } = useAuth();
  const [gpu, setGpu] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setGpu(null);
      return;
    }
    fetchUserProfile(user).then((p) => setGpu(p.gpu_dollars ?? 0));
  }, [user]);

  return (
    <div className="header">
      <div className="logo">
        <h1>🚨 Prompt &amp; Dump</h1>
        <span>We don&apos;t pump stocks. We prompt them.</span>
      </div>
      <div className="header-right">
        <div className="gpu-badge" style={{ display: user ? 'flex' : 'none' }}>
          ⚡ {gpu !== null ? gpu.toLocaleString() : '---'} GPU
        </div>
        {!user ? (
          <div id="hGuest">
            <button type="button" className="btn-signin" onClick={() => setLoginOpen(true)}>
              👀 Sign In
            </button>
          </div>
        ) : (
          <div id="hLoggedIn" className="user-info" style={{ display: 'flex' }}>
            <span className="user-badge">SPECTATOR</span>
            <span id="hUser">{user.username}</span>
            <button type="button" className="btn-logout" onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
