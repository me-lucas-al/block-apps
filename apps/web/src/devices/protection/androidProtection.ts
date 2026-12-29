import type { DeviceProtection } from './DeviceProtection'

const ACCESSIBILITY_REMINDER =
  'O serviço de acessibilidade, que faz os bloqueios, não aparece aqui: confira no app.'

export function describeAndroidProtection(adminActive: boolean | null): DeviceProtection {
  if (adminActive === null) {
    return {
      state: 'unknown',
      title: 'Proteção contra desinstalação não informada',
      explanation: ACCESSIBILITY_REMINDER,
      nextStep: 'Abra o Block Apps neste aparelho para atualizar o estado.',
    }
  }
  if (adminActive) {
    return {
      state: 'on',
      title: 'Proteção contra desinstalação ligada',
      explanation: `Para desinstalar o Block Apps, é preciso antes desativar o administrador do aparelho. ${ACCESSIBILITY_REMINDER}`,
      nextStep: null,
    }
  }
  return {
    state: 'off',
    title: 'Proteção contra desinstalação desligada',
    explanation: `O Block Apps pode ser desinstalado deste aparelho sem nenhum passo a mais. ${ACCESSIBILITY_REMINDER}`,
    nextStep: 'Abra o Block Apps no aparelho e, em “Proteção contra desinstalação”, toque em “Ativar”.',
  }
}
