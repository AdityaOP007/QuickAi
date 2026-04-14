import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter} from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'


const PUBLISHER_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHER_KEY) {
  throw new Error('Missing Publishable key')
}


createRoot(document.getElementById('root')).render(
  <ClerkProvider publishableKey={PUBLISHER_KEY}
  afterSignOutUrl='/'>
      <BrowserRouter>
      <App />
    </BrowserRouter>
  </ClerkProvider>
  
  
 
)
