import { useEffect, useState } from 'react';
import { fetchChatMessages } from '../../services/mockApi';

export function LiveChatPanel({ refreshKey }: { refreshKey: number }) {
  const [msgs, setMsgs] = useState<Awaited<ReturnType<typeof fetchChatMessages>>>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetchChatMessages().then(setMsgs);
  }, [refreshKey]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', maxHeight: 700 }}>
      <div
        style={{
          padding: '10px 14px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <span style={{ fontSize: 16, fontWeight: 700 }}>💬 Live Chat</span>
          <span id="chatOnline" style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 8 }}>
            128 online (mock)
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span
            id="chatLive"
            style={{
              fontSize: 10,
              padding: '3px 8px',
              background: 'rgba(0,255,136,0.15)',
              color: 'var(--green)',
              borderRadius: 10,
            }}
          >
            ● LIVE
          </span>
          <button
            type="button"
            id="chatRefreshBtn"
            style={{
              padding: '4px 12px',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.06)',
              color: 'var(--text)',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            🔄 Refresh
          </button>
        </div>
      </div>
      <div
        id="chatInputArea"
        style={{
          padding: '10px 14px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <input
          id="chatInput"
          type="text"
          maxLength={500}
          placeholder="Say something to the NPCs..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.04)',
            color: 'var(--text)',
            fontSize: 13,
            outline: 'none',
          }}
        />
        <button
          type="button"
          id="chatSendBtn"
          style={{
            padding: '8px 16px',
            borderRadius: 20,
            border: 'none',
            background: 'var(--accent)',
            color: '#000',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Send 🚀
        </button>
      </div>
      <div
        id="chatMessages"
        style={{ flex: 1, overflowY: 'auto', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}
      >
        {msgs.map((m, i) => (
          <div
            key={i}
            className={`chat-msg ${m.kind === 'trade_open' ? 'msg-trade_open' : 'msg-banter'}`}
            style={{ display: 'flex', gap: 8 }}
          >
            <div className="chat-avatar">💬</div>
            <div className="chat-body">
              <span className="chat-user">{m.user}</span>
              <span className="chat-mbti">{m.mbti}</span>
              <span className="chat-time">{m.time}</span>
              <div className="chat-text">
                {m.text}
                {'ticker' in m && m.ticker ? (
                  <span className="chat-ticker">{m.ticker}</span>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
