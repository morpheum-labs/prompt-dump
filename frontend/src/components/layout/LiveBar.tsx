import { useEffect, useState } from 'react';

const MOCK_MSGS = [
  { cls: 'trade', text: 'NVDA: flow imbalance detected' },
  { cls: 'liquidation', text: '💀 Liquidation cluster near 127' },
  { cls: 'swarm', text: 'Swarm consensus: risk-on into close' },
];

export function LiveBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % MOCK_MSGS.length), 8000);
    return () => clearInterval(t);
  }, []);

  const m = MOCK_MSGS[i]!;

  return (
    <div className="live-bar" id="liveBar">
      <div className="live-dot" id="liveDot" aria-hidden />
      <span style={{ color: 'var(--muted)', fontSize: 10 }} id="liveStatus" aria-live="polite" role="status">
        LIVE
      </span>
      <div className="live-msgs" id="liveMsgs">
        <span className={`live-msg ${m.cls}`}>{m.text}</span>
      </div>
    </div>
  );
}
