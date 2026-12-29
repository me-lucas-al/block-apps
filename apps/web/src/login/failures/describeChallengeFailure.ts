import { describeAuthFailure } from './describeAuthFailure'

export const CHALLENGE_FAILURE =
  'Não foi possível concluir a entrada. Volte e digite e-mail e senha de novo.'

export function describeChallengeFailure(failure: unknown): string {
  return describeAuthFailure(failure, CHALLENGE_FAILURE)
}
