import type { CSSProperties } from 'react';
import type { TabId } from './types';

export interface TabDefinition {
  id: TabId;
  label: string;
  ariaLabel: string;
  className?: string;
  style?: CSSProperties;
}

/** Mirrors design tab order and special styling. */
export const TAB_DEFINITIONS: TabDefinition[] = [
  { id: 'livenews', label: '🔴 LIVE', ariaLabel: 'Live News', style: { color: '#ff0000', fontWeight: 800 } },
  { id: 'trading', label: '📈 Trading', ariaLabel: 'Trading Floor', className: 't-trade' },
  { id: 'halloffame', label: '🏆 Hall of Fame', ariaLabel: 'Hall of Fame' },
  { id: 'news', label: '📰 News', ariaLabel: 'News Feed' },
  { id: 'analysis', label: '🔬 Analysis', ariaLabel: 'Research Analysis' },
  { id: 'market', label: '📈 Market', ariaLabel: 'Market Data' },
  { id: 'oracle', label: '🔮 Oracle', ariaLabel: 'Oracle Predictions' },
  { id: 'arena', label: '⚔️ Arena', ariaLabel: 'Discussion Arena' },
  { id: 'battle', label: '⚔️ Battle', ariaLabel: 'GPU Battles' },
  { id: 'sec', label: '🚨 SEC', ariaLabel: 'SEC Enforcement' },
  { id: 'republic', label: '🌐 Republic', ariaLabel: 'Republic Dashboard', style: { color: '#a29bfe' } },
  { id: 'livechat', label: '💬 Live Chat', ariaLabel: 'Live Chat' },
];
