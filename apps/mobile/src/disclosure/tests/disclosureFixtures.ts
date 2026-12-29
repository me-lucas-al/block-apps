import { vi } from 'vitest'
import type { DisclosedProtectionCheck } from '../../ports/protection/ProtectionPort'

export function buildDisclosedCheck(
  overrides: Partial<DisclosedProtectionCheck> = {},
): DisclosedProtectionCheck {
  return {
    id: 'accessibility',
    title: 'Serviço de acessibilidade',
    description: 'Necessário para bloquear apps.',
    active: true,
    actionLabel: 'Ativar',
    disclosure: { version: 2, title: 'Uso', introduction: 'Texto', sections: [] },
    performAction: vi.fn(),
    ...overrides,
  }
}

export function buildConsentStore(acceptedVersion: number | null) {
  let storedVersion = acceptedVersion
  return {
    loadAcceptedVersion: vi.fn(async () => storedVersion),
    saveAcceptedVersion: vi.fn(async (version: number) => {
      storedVersion = version
    }),
  }
}
