import type { NavigationAttempt } from '../blocking/navigation/navigationAttempt'
import type { BackgroundServices } from './composition'
import { logFailure } from './logFailure'

const WEB_PAGES_FILTER: chrome.webNavigation.WebNavigationEventFilter = {
  url: [{ schemes: ['http', 'https'] }],
}

function registerAdultSiteListeners({ adultSiteGuard }: BackgroundServices): void {
  const blockAdultSiteOnNavigation = ({ tabId, frameId, url }: NavigationAttempt) =>
    void adultSiteGuard
      .blockAdultSite({ tabId, frameId, url })
      .catch(logFailure('adult site guard'))

  chrome.webNavigation.onBeforeNavigate.addListener(blockAdultSiteOnNavigation, WEB_PAGES_FILTER)
  chrome.webNavigation.onCommitted.addListener(blockAdultSiteOnNavigation, WEB_PAGES_FILTER)
}

function registerPrivateWindowListener({ privateWindowsCloser }: BackgroundServices): void {
  if (!chrome.windows) return
  chrome.windows.onCreated.addListener((createdWindow) => {
    if (!createdWindow.incognito) return
    void privateWindowsCloser.closeForbiddenWindows().catch(logFailure('private windows'))
  })
}

export function registerProtectionListeners(services: BackgroundServices): void {
  registerAdultSiteListeners(services)
  registerPrivateWindowListener(services)
}
