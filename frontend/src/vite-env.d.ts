/// <reference types="vite/client" />

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare global {
  interface Window {
    TradingView?: {
      widget: new (config: Record<string, unknown>) => { remove?: () => void };
    };
    Chart?: typeof import('chart.js').Chart;
  }
}

export {};
