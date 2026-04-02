import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { TabProvider } from './context/TabContext';
import App from './App';
import './styles/app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <AppProvider>
        <TabProvider>
          <App />
        </TabProvider>
      </AppProvider>
    </AuthProvider>
  </StrictMode>,
);
