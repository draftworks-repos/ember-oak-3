import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Only activate scroll-reveal hiding when JavaScript runs
document.documentElement.classList.add('reveal-ready');

createRoot(document.getElementById('root')!).render(<App />);
