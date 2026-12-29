import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { readPublicLinks } from './adapters/readPublicLinks'
import { App } from './App'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/forms.css'
import './styles/account.css'
import './styles/schedule.css'
import './styles/rules.css'
import './styles/rule-form.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <App publicLinks={readPublicLinks()} />
  </StrictMode>,
)
