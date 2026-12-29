const NAVIGATION_EVENT = 'block-apps:navigation'

export function navigateTo(path: string): void {
  if (path === window.location.pathname) return
  window.history.pushState(null, '', path)
  window.dispatchEvent(new Event(NAVIGATION_EVENT))
}

export function replacePath(path: string): void {
  window.history.replaceState(null, '', path)
  window.dispatchEvent(new Event(NAVIGATION_EVENT))
}

export function readCurrentPath(): string {
  return window.location.pathname
}

export function watchCurrentPath(onPathChanged: () => void): () => void {
  window.addEventListener('popstate', onPathChanged)
  window.addEventListener(NAVIGATION_EVENT, onPathChanged)
  return () => {
    window.removeEventListener('popstate', onPathChanged)
    window.removeEventListener(NAVIGATION_EVENT, onPathChanged)
  }
}
