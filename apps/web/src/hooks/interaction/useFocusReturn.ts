import { useEffect, useRef } from 'react'

export function useFocusReturn<OpenerElement extends HTMLElement>(panelOpen: boolean) {
  const openerRef = useRef<OpenerElement>(null)
  const panelWasOpen = useRef(panelOpen)

  useEffect(() => {
    if (panelWasOpen.current && !panelOpen) openerRef.current?.focus()
    panelWasOpen.current = panelOpen
  }, [panelOpen])

  return openerRef
}
