import { createRoot } from 'react-dom/client';
import { App } from './App';
import { PublicAdminSession } from './components/PublicAdminSession';
import { startUmami } from './lib/umami';
import { registerServiceWorker } from './lib/pwa';
import './styles/global.css';
import './styles/cartografia.css';

createRoot(document.getElementById('root')!).render(<PublicAdminSession><App /></PublicAdminSession>);
registerServiceWorker();
startUmami(import.meta.env.VITE_UMAMI_SCRIPT_URL, import.meta.env.VITE_UMAMI_WEBSITE_ID);
