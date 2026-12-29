import { lazy } from 'react'
import { AccountLoadFailureScreen } from './AccountLoadFailureScreen'

export const LazyAccountArea = lazy(async () => {
  try {
    return { default: (await import('./AccountArea')).AccountArea }
  } catch (loadFailure) {
    console.error(loadFailure)
    return { default: AccountLoadFailureScreen }
  }
})
