import { describe, expect, it } from 'vitest'
import {
  describeGoogleSignInFailure,
  UNFINISHED_SIGN_IN_FAILURE,
  LINKED_ACCOUNT_FAILURE,
  MISSING_SIGN_IN_FAILURE,
} from '../describeGoogleSignInFailure'
import { GoogleAccountLinkedError } from '../GoogleAccountLinkedError'
import { MissingPendingGoogleSignInError } from '../MissingPendingGoogleSignInError'

describe('describeGoogleSignInFailure', () => {
  it('asks for a second sign in after linking the accounts', () => {
    expect(describeGoogleSignInFailure(new GoogleAccountLinkedError())).toBe(LINKED_ACCOUNT_FAILURE)
  })

  it('explains a callback without a started sign in', () => {
    expect(describeGoogleSignInFailure(new MissingPendingGoogleSignInError())).toBe(MISSING_SIGN_IN_FAILURE)
  })

  it('never shows the text sent by the provider', () => {
    expect(describeGoogleSignInFailure(new Error('call this number'))).toBe(UNFINISHED_SIGN_IN_FAILURE)
  })
})
