/// <reference types="vite/client" />

declare global {
  interface Window {
    TradingView?: {
      widget: new (config: Record<string, unknown>) => { remove?: () => void };
    };
    Chart?: typeof import('chart.js').Chart;
  }
}

export {};
