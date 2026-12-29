import { useEffect, useRef } from 'react'
import { readPageTitle, type RouteName } from '../routing/routes'

export function usePageChangeAnnouncement(routeName: RouteName) {
  const mainRef = useRef<HTMLElement>(null)
  const announcedRoute = useRef(routeName)

  useEffect(() => {
    document.title = readPageTitle(routeName)
    if (announcedRoute.current === routeName) return
    announcedRoute.current = routeName
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [routeName])

  return mainRef
}
