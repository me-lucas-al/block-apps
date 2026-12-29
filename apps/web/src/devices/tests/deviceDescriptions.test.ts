import { ApiError } from '@block-apps/api'
import { describe, expect, it } from 'vitest'
import { SESSION_ENDED_NOTICE } from '../../account/sessionEndedNotice'
import { abbreviateDeviceId } from '../abbreviateDeviceId'
import {
  CONNECTION_FAILURE,
  DELETION_NOT_FINISHED,
  describeDeviceListFailure,
  SERVER_FAILURE,
} from '../describeDeviceListFailure'
import { describeLastSeen } from '../describeLastSeen'

const NOW = new Date('2026-12-29T15:00:00.000Z')

describe('describeLastSeen', () => {
  it.each([
    ['2026-12-29T14:59:30.000Z', 'há menos de 1 minuto'],
    ['2026-12-29T15:03:00.000Z', 'há menos de 1 minuto'],
    ['2026-12-29T14:55:00.000Z', 'há 5 minutos'],
    ['2026-12-29T12:00:00.000Z', 'há 3 horas'],
    ['2026-12-27T15:00:00.000Z', 'há 2 dias'],
    ['2026-10-20T15:00:00.000Z', 'há 2 meses'],
    ['2025-12-01T15:00:00.000Z', 'há 1 ano'],
  ])('tells how long ago %s was', (lastSeen, relative) => {
    expect(describeLastSeen(lastSeen, NOW)?.relative).toBe(relative)
  })

  it('gives the full date in the time zone of the reader', () => {
    const absolute = describeLastSeen('2026-12-29T01:30:00.000Z', NOW, 'America/Sao_Paulo')?.absolute
    expect(absolute).toContain('28 de dezembro de 2026')
    expect(absolute).toContain('22:30')
  })

  it('does not invent a date', () => {
    expect(describeLastSeen('', NOW)).toBeNull()
  })
})

describe('abbreviateDeviceId', () => {
  it('keeps the random end, since the start repeats the platform', () => {
    expect(abbreviateDeviceId('android-1766966400000-k3x9q2ab')).toBe('x9q2ab')
  })
})

describe('describeDeviceListFailure', () => {
  it.each([
    [new TypeError('Failed to fetch'), CONNECTION_FAILURE],
    [new ApiError(401, 'unauthorized'), SESSION_ENDED_NOTICE],
    [new ApiError(500, 'internal error'), SERVER_FAILURE],
    [new ApiError(409, 'busy', { code: 'account-deletion-in-progress' }), DELETION_NOT_FINISHED],
  ])('explains %s', (failure, expectedText) => {
    expect(describeDeviceListFailure(failure)).toBe(expectedText)
  })
})
