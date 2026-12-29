const CONNECTION_FAILURE_PATTERN = /failed to fetch|networkerror|network request failed|network error|load failed/i

export const CONNECTION_FAILURE_MESSAGE = 'Sem conexão. Verifique a internet e tente de novo.'

export function isConnectionFailure(failure: unknown): boolean {
  return failure instanceof Error && CONNECTION_FAILURE_PATTERN.test(failure.message)
}
