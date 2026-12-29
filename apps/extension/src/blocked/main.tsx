import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@block-apps/design/styles.css'
import { ChromeBlockedTabPort } from '../adapters/chrome/browser/ChromeBlockedTabPort'
import { BlockedPage } from './BlockedPage'
import './blocked.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

const blockedTab = new ChromeBlockedTabPort()
const blockedAddress = new URLSearchParams(window.location.search)

createRoot(rootElement).render(
  <StrictMode>
    <BlockedPage
      blockedSite={blockedAddress.get('site')}
      blockedKeyword={blockedAddress.get('keyword')}
      onLeave={() => void blockedTab.replaceWithNewTab()}
    />
  </StrictMode>,
)
