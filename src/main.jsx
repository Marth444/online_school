import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { CoursesProvider } from './context/CoursesContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <CoursesProvider>
      <App />
    </CoursesProvider>
  </HashRouter>
)
