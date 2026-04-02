import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from './context/AuthContext';
import { TabProvider } from './context/TabContext';
import App from './App';
import './styles/app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <TabProvider>
        <App />
      </TabProvider>
    </AuthProvider>
  </StrictMode>,
);
