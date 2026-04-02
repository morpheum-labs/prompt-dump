import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface AppContextType {
  generatedAddress: string | null;
  mnemonic: string | null;
  setGeneratedData: (address: string, mnemonic: string) => void;
  clearGeneratedData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_MNEMONIC = 'onboard_mnemonic';
const STORAGE_KEY_WALLET_ADDRESS = 'onboard_wallet_address';

export function AppProvider({ children }: { children: ReactNode }) {
  const [generatedAddress, setGeneratedAddress] = useState<string | null>(null);
  const [mnemonic, setMnemonic] = useState<string | null>(null);

  useEffect(() => {
    const oldAddress = localStorage.getItem('generatedAddress');
    const oldMnemonic = localStorage.getItem('mnemonic');

    if (oldAddress && oldMnemonic) {
      localStorage.setItem(STORAGE_KEY_WALLET_ADDRESS, oldAddress);
      localStorage.setItem(STORAGE_KEY_MNEMONIC, oldMnemonic);
      localStorage.removeItem('generatedAddress');
      localStorage.removeItem('mnemonic');
    }

    const storedAddress = localStorage.getItem(STORAGE_KEY_WALLET_ADDRESS);
    const storedMnemonic = localStorage.getItem(STORAGE_KEY_MNEMONIC);

    if (storedAddress) {
      setGeneratedAddress(storedAddress);
      setMnemonic(storedMnemonic !== null ? storedMnemonic : null);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY_WALLET_ADDRESS) {
        setGeneratedAddress(e.newValue);
      } else if (e.key === STORAGE_KEY_MNEMONIC) {
        setMnemonic(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const setGeneratedData = useCallback((address: string, mnemonicValue: string) => {
    setGeneratedAddress(address);
    setMnemonic(mnemonicValue);
    localStorage.setItem(STORAGE_KEY_WALLET_ADDRESS, address);
    localStorage.setItem(STORAGE_KEY_MNEMONIC, mnemonicValue);
  }, []);

  const clearGeneratedData = useCallback(() => {
    setGeneratedAddress(null);
    setMnemonic(null);
    localStorage.removeItem(STORAGE_KEY_WALLET_ADDRESS);
    localStorage.removeItem(STORAGE_KEY_MNEMONIC);
  }, []);

  const contextValue = useMemo(
    () => ({
      generatedAddress,
      mnemonic,
      setGeneratedData,
      clearGeneratedData,
    }),
    [generatedAddress, mnemonic, setGeneratedData, clearGeneratedData],
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
