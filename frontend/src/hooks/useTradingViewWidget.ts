import { useEffect, useRef } from 'react';
import { tvSymbol } from '../domain/tvMap';

declare global {
  interface Window {
    TradingView?: {
      widget: new (config: Record<string, unknown>) => { remove?: () => void };
    };
  }
}

/**
 * Embeds TradingView Advanced Chart — same options as the design `loadTVChart`.
 */
export function useTradingViewWidget(ticker: string | null, containerId: string) {
  const widgetRef = useRef<{ remove?: () => void } | null>(null);

  useEffect(() => {
    if (!ticker) return;
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    const sym = tvSymbol(ticker);
    try {
      if (!window.TradingView?.widget) return;
      widgetRef.current = new window.TradingView.widget({
        width: '100%',
        height: '100%',
        symbol: sym,
        interval: 'D',
        timezone: 'Etc/UTC',
        theme: 'dark',
        style: '1',
        locale: 'en',
        backgroundColor: '#0a0a1a',
        gridColor: 'rgba(37,37,96,0.3)',
        toolbar_bg: '#111128',
        enable_publishing: false,
        hide_top_toolbar: false,
        hide_legend: false,
        save_image: false,
        withdateranges: true,
        allow_symbol_change: false,
        container_id: containerId,
        autosize: true,
      });
    } catch {
      container.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--muted)">Chart loading...</div>`;
    }
    return () => {
      widgetRef.current?.remove?.();
      widgetRef.current = null;
      const el = document.getElementById(containerId);
      if (el) el.innerHTML = '';
    };
  }, [ticker, containerId]);
}
