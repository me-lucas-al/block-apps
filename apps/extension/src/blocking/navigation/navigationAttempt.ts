const MAIN_FRAME_ID = 0

export type NavigationAttempt = {
  readonly tabId: number
  readonly frameId: number
  readonly url: string
}

export function isMainFrameOfRealTab({ tabId, frameId }: NavigationAttempt): boolean {
  return frameId === MAIN_FRAME_ID && tabId >= 0
}
