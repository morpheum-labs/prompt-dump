import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAppContext } from '../../context/AppContext';
import { truncateAddress } from '../../lib/formatAddress';
import { fetchUserProfile } from '../../services/mockApi';

export function Header() {
  const { user, setLoginOpen, setWalletOpen, logout } = useAuth();
  const { generatedAddress, clearGeneratedData } = useAppContext();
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
      <div
        className="header-right"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexWrap: 'wrap',
          justifyContent: 'flex-end',
        }}
      >
        <div className="gpu-badge" style={{ display: user ? 'flex' : 'none' }}>
          ⚡ {gpu !== null ? gpu.toLocaleString() : '---'} GPU
        </div>
        {!user ? (
          <div id="hGuest" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn-signin"
              onClick={() => {
                setWalletOpen(false);
                setLoginOpen(true);
              }}
            >
              👀 Sign In
            </button>
            {!generatedAddress ? (
              <button
                type="button"
                className="btn-signin"
                onClick={() => {
                  setLoginOpen(false);
                  setWalletOpen(true);
                }}
              >
                Connect Wallet
              </button>
            ) : null}
          </div>
        ) : (
          <div id="hLoggedIn" className="user-info" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="user-badge">SPECTATOR</span>
            <span id="hUser">{user.username}</span>
            <button type="button" className="btn-logout" onClick={logout}>
              Logout
            </button>
          </div>
        )}
        {generatedAddress ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="user-badge" title={generatedAddress} style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              ⛓ {truncateAddress(generatedAddress)}
            </span>
            <button type="button" className="btn-logout" onClick={() => clearGeneratedData()}>
              Disconnect wallet
            </button>
          </div>
        ) : null}
        {user && !generatedAddress ? (
          <button
            type="button"
            className="btn-signin"
            onClick={() => {
              setLoginOpen(false);
              setWalletOpen(true);
            }}
          >
            Connect Wallet
          </button>
        ) : null}
      </div>
    </div>
  );
}
