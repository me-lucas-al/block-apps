import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

export function useLostFocusRecovery(
  changingContent: unknown,
  fallbackRef: RefObject<HTMLElement | null>,
): void {
  const earlierContent = useRef(changingContent)

  useEffect(() => {
    if (earlierContent.current === changingContent) return
    earlierContent.current = changingContent
    if (document.activeElement !== document.body) return
    fallbackRef.current?.focus({ preventScroll: true })
  }, [changingContent, fallbackRef])
}
