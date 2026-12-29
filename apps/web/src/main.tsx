import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { readPublicLinks } from './adapters/readPublicLinks'
import { App } from './App'
import '@block-apps/design/styles.css'
import './styles/index.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <App publicLinks={readPublicLinks()} />
  </StrictMode>,
)
