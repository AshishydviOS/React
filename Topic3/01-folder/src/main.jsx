import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Option 1
createRoot(document.getElementById('root')).render(<App />)

// Option 2: It is not working
// createRoot(document.getElementById('root')).render(App())
