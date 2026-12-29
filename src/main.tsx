import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { LucideProvider } from 'lucide-react'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      {/* Icônes : trait de 1,5 partout, tailles 16, 20 ou 24. */}
      <LucideProvider size={20} strokeWidth={1.5}>
        <HashRouter>
          <App />
        </HashRouter>
      </LucideProvider>
    </MotionConfig>
  </StrictMode>,
)
