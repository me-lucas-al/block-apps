import { ApiError } from '@block-apps/api'
import { describe, expect, it } from 'vitest'
import { AccountEmailMismatchError } from '../AccountEmailMismatchError'
import {
  DELETION_REFUSED,
  DELETION_UNFINISHED,
  DELETION_WITHOUT_SESSION,
  describeDeletionFailure,
  EMAIL_MISMATCH,
  UNCONFIRMED_DELETION,
} from '../describeDeletionFailure'
import { SignedOutBeforeDeletionError } from '../SignedOutBeforeDeletionError'
import { UnconfirmedAccountDeletionError } from '../UnconfirmedAccountDeletionError'

describe('describeDeletionFailure', () => {
  it.each([
    [new AccountEmailMismatchError(), EMAIL_MISMATCH],
    [new UnconfirmedAccountDeletionError(new TypeError('Failed to fetch')), UNCONFIRMED_DELETION],
    [new Error('unexpected'), UNCONFIRMED_DELETION],
    [new SignedOutBeforeDeletionError(), DELETION_WITHOUT_SESSION],
    [new ApiError(401, 'unauthorized'), DELETION_UNFINISHED],
    [new ApiError(429, 'too many requests'), DELETION_REFUSED],
  ])('explains %s', (failure, expectedText) => {
    expect(describeDeletionFailure(failure)).toBe(expectedText)
  })

  it('tells the last administrator to choose another one', () => {
    expect(describeDeletionFailure(new ApiError(409, 'last admin'))).toContain('único administrador')
  })
})
