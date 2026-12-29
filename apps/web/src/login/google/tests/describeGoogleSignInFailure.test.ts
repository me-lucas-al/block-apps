import { describe, expect, it } from 'vitest'
import {
  describeGoogleSignInFailure,
  GOOGLE_SIGN_IN_FAILURE,
  LINKED_ACCOUNT_NOTICE,
  MISSING_SIGN_IN_NOTICE,
} from '../describeGoogleSignInFailure'
import { MissingPendingGoogleSignInError } from '../MissingPendingGoogleSignInError'

describe('describeGoogleSignInFailure', () => {
  it('asks for a second sign in after linking the accounts', () => {
    const linkedFailure = new Error('PreSignUp failed with error GOOGLE_ACCOUNT_LINKED_PLEASE_SIGN_IN.')

    expect(describeGoogleSignInFailure(linkedFailure)).toBe(LINKED_ACCOUNT_NOTICE)
  })

  it('explains a callback without a started sign in', () => {
    expect(describeGoogleSignInFailure(new MissingPendingGoogleSignInError())).toBe(MISSING_SIGN_IN_NOTICE)
  })

  it('never shows the text sent by the provider', () => {
    expect(describeGoogleSignInFailure(new Error('call this number'))).toBe(GOOGLE_SIGN_IN_FAILURE)
  })
})
