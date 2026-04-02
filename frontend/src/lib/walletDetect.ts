/**
 * Same detection order as mormlayer useAgentDelegation (Phantom → OneKey → MetaMask → generic injected).
 */
export type SupportedWallet = 'metamask' | 'phantom' | 'onekey';

interface EthereumProvider {
  request(args: { method: 'eth_requestAccounts' }): Promise<string[]>;
  isMetaMask?: boolean;
  isPhantom?: boolean;
  isOneKey?: boolean;
}

interface PhantomProvider {
  ethereum?: EthereumProvider;
  isPhantom?: boolean;
}

interface OneKeyProvider {
  ethereum?: EthereumProvider;
  isOneKey?: boolean;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
    phantom?: PhantomProvider;
    $onekey?: OneKeyProvider;
  }
}

export function detectSupportedWallet(): SupportedWallet | null {
  if (typeof window === 'undefined') return null;

  if (window.phantom?.ethereum || window.ethereum?.isPhantom) {
    return 'phantom';
  }

  if (window.$onekey?.ethereum || window.ethereum?.isOneKey) {
    return 'onekey';
  }

  if (window.ethereum?.isMetaMask) {
    return 'metamask';
  }

  if (window.ethereum) {
    return 'metamask';
  }

  return null;
}

export const WALLET_DISPLAY_NAMES: Record<string, string> = {
  phantom: 'Phantom',
  metamask: 'MetaMask',
  onekey: 'OneKey',
};

export interface EthRequestProvider {
  request(args: { method: 'eth_requestAccounts' }): Promise<string[]>;
}
