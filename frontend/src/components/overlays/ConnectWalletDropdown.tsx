import { useCallback, useEffect, useMemo, useState } from 'react';
import { isAddress } from 'viem';
import { mnemonicToAccount } from 'viem/accounts';
import { useAuth } from '../../context/AuthContext';
import { useAppContext } from '../../context/AppContext';
import {
  detectSupportedWallet,
  WALLET_DISPLAY_NAMES,
  type EthRequestProvider,
} from '../../lib/walletDetect';

export function ConnectWalletDropdown() {
  const { walletOpen, setWalletOpen } = useAuth();
  const { setGeneratedData } = useAppContext();

  const [mnemonic, setMnemonic] = useState('');
  const [mnemonicError, setMnemonicError] = useState<string | null>(null);
  const [walletError, setWalletError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    if (!walletOpen) {
      setMnemonic('');
      setMnemonicError(null);
      setWalletError(null);
    }
  }, [walletOpen]);

  const supportedWallet = useMemo(() => detectSupportedWallet(), [walletOpen]);
  const isWalletDetected = !!supportedWallet;
  const walletDisplayName = supportedWallet
    ? WALLET_DISPLAY_NAMES[supportedWallet] ?? 'Browser Wallet'
    : '';

  const deriveAddressFromMnemonic = useCallback(async (phrase: string): Promise<string | null> => {
    const trimmed = phrase.trim();
    if (!trimmed) return null;
    try {
      const account = mnemonicToAccount(trimmed);
      return account.address;
    } catch {
      return null;
    }
  }, []);

  const handleMnemonicConnect = useCallback(async () => {
    setIsConnecting(true);
    setMnemonicError(null);
    const trimmed = mnemonic.trim();
    if (!trimmed) {
      setMnemonicError('Please enter a mnemonic phrase');
      setIsConnecting(false);
      return;
    }
    try {
      const address = await deriveAddressFromMnemonic(trimmed);
      if (!address) {
        setMnemonicError('Invalid mnemonic phrase');
        return;
      }
      setGeneratedData(address, trimmed);
      setWalletOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Connection failed';
      setMnemonicError(msg);
    } finally {
      setIsConnecting(false);
    }
  }, [mnemonic, deriveAddressFromMnemonic, setGeneratedData, setWalletOpen]);

  const handleWalletExtensionConnect = useCallback(async () => {
    if (!supportedWallet) return;
    const w = typeof window !== 'undefined' ? window : null;
    if (!w) return;

    setIsConnecting(true);
    setWalletError(null);

    let provider: EthRequestProvider | null = w.ethereum as EthRequestProvider | null;
    if (supportedWallet === 'phantom') {
      const phantomEth = w.phantom?.ethereum;
      const phantomSelf =
        w.phantom && 'request' in w.phantom && typeof (w.phantom as EthRequestProvider).request === 'function'
          ? (w.phantom as EthRequestProvider)
          : null;
      provider =
        (phantomEth as EthRequestProvider) ??
        phantomSelf ??
        (w.ethereum?.isPhantom ? (w.ethereum as EthRequestProvider) : null);
    } else if (supportedWallet === 'onekey') {
      provider = (w.$onekey?.ethereum ?? w.ethereum) as EthRequestProvider | null;
    }

    if (!provider || typeof provider.request !== 'function') {
      setWalletError('Wallet provider not available');
      setIsConnecting(false);
      return;
    }

    try {
      const accounts = await provider.request({ method: 'eth_requestAccounts' });
      if (!accounts?.length || !accounts[0]) {
        setWalletError('No accounts returned. Please approve the connection in your wallet.');
        return;
      }
      const address = accounts[0];
      if (!isAddress(address)) {
        setWalletError('Invalid address returned from wallet');
        return;
      }
      setGeneratedData(address, '');
      setWalletOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to connect wallet';
      setWalletError(msg);
    } finally {
      setIsConnecting(false);
    }
  }, [supportedWallet, setGeneratedData, setWalletOpen]);

  if (!walletOpen) return null;

  const greyed = !isWalletDetected;

  return (
    <>
      <button
        type="button"
        className={`login-dd-backdrop ${walletOpen ? 'active' : ''}`}
        id="walletBackdrop"
        aria-label="Close wallet connect"
        onClick={() => setWalletOpen(false)}
      />
      <div className={`login-dropdown ${walletOpen ? 'active' : ''}`} id="walletDropdown">
        <div className="login-dd-inner">
          <div className="login-dd-header">
            <h3>Connect Wallet</h3>
            <button type="button" className="login-dd-close" onClick={() => setWalletOpen(false)}>
              ✕
            </button>
          </div>
          <p style={{ fontSize: 11, color: 'var(--muted)', margin: '0 0 12px', lineHeight: 1.4 }}>
            Choose how to connect. Mnemonic derives the same ETH address as mormlayer (standard BIP44 path).
          </p>

          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 6, color: 'var(--text)' }}>
              1. Mnemonic phrase
            </div>
            <textarea
              value={mnemonic}
              onChange={(e) => {
                setMnemonic(e.target.value);
                setMnemonicError(null);
              }}
              placeholder="12 or 24 word mnemonic…"
              rows={3}
              disabled={isConnecting}
              autoComplete="off"
              style={{
                width: '100%',
                padding: 10,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                color: 'var(--text)',
                fontSize: 12,
                fontFamily: "'Outfit',sans-serif",
                resize: 'vertical',
                minHeight: 72,
                boxSizing: 'border-box',
              }}
            />
            {mnemonicError ? (
              <div style={{ fontSize: 11, color: 'var(--red)', marginTop: 6 }}>{mnemonicError}</div>
            ) : null}
            <button
              type="button"
              className="btn btn-primary"
              style={{
                width: '100%',
                marginTop: 8,
                padding: 11,
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 8,
              }}
              onClick={() => void handleMnemonicConnect()}
              disabled={isConnecting || !mnemonic.trim()}
            >
              {isConnecting ? 'Connecting…' : 'Connect with Mnemonic'}
            </button>
          </div>

          <div
            style={{
              opacity: greyed ? 0.45 : 1,
              pointerEvents: greyed ? 'none' : 'auto',
              marginBottom: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 6, color: 'var(--text)' }}>
              2. Wallet extension
            </div>
            <p style={{ fontSize: 10, color: 'var(--muted)', margin: '0 0 8px', lineHeight: 1.4 }}>
              {isWalletDetected ? `${walletDisplayName} detected` : 'No wallet extension detected'}
            </p>
            {walletError ? (
              <div style={{ fontSize: 11, color: 'var(--red)', marginBottom: 8 }}>{walletError}</div>
            ) : null}
            <button
              type="button"
              className="btn btn-secondary"
              style={{
                width: '100%',
                padding: 11,
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 8,
              }}
              onClick={() => void handleWalletExtensionConnect()}
              disabled={!isWalletDetected || isConnecting}
            >
              {isConnecting
                ? 'Connecting…'
                : isWalletDetected
                  ? `Connect with ${walletDisplayName}`
                  : 'No wallet available'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
