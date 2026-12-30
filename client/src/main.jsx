import { createRoot } from 'react-dom/client'
import { AuthProvider } from './AuthContext'
import App from './App'
import ThemeToggle from './ThemeToggle'
import './index.css'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
    <ThemeToggle />
  </AuthProvider>
)