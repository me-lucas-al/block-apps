import type { PendingGoogleSignIn, PendingGoogleSignInStore } from '../ports/PendingGoogleSignInStore'

const STORAGE_KEY = 'block_apps_web_google_sign_in'

function parsePendingSignIn(serializedSignIn: string): PendingGoogleSignIn | null {
  try {
    const parsed: unknown = JSON.parse(serializedSignIn)
    if (typeof parsed !== 'object' || parsed === null) return null
    if (!('verifier' in parsed) || !('state' in parsed)) return null
    const { verifier, state } = parsed
    if (typeof verifier !== 'string' || typeof state !== 'string') return null
    return verifier && state ? { verifier, state } : null
  } catch {
    return null
  }
}

export class WebPendingGoogleSignInStore implements PendingGoogleSignInStore {
  constructor(private readonly storage: Storage = window.sessionStorage) {}

  savePendingSignIn({ verifier, state }: PendingGoogleSignIn): void {
    this.storage.setItem(STORAGE_KEY, JSON.stringify({ verifier, state }))
  }

  takePendingSignIn(): PendingGoogleSignIn | null {
    const serializedSignIn = this.storage.getItem(STORAGE_KEY)
    this.storage.removeItem(STORAGE_KEY)
    return serializedSignIn ? parsePendingSignIn(serializedSignIn) : null
  }
}
