import type { DeviceProtection } from './DeviceProtection'

export function describeIosProtection(adminActive: boolean | null): DeviceProtection {
  if (adminActive === null) {
    return {
      state: 'unknown',
      title: 'Autorização do Tempo de Uso não informada',
      explanation: 'Sem essa autorização, nada é bloqueado no iPhone.',
      nextStep: 'Abra o Block Apps no iPhone para atualizar o estado.',
    }
  }
  if (adminActive) {
    return {
      state: 'on',
      title: 'Tempo de Uso autorizado',
      explanation: 'O Block Apps tem a autorização de que precisa para bloquear apps e sites.',
      nextStep: null,
    }
  }
  return {
    state: 'off',
    title: 'Tempo de Uso sem autorização',
    explanation: 'Sem essa autorização, nada é bloqueado neste iPhone.',
    nextStep: 'Abra o Block Apps no iPhone e, em “Autorização do Tempo de Uso”, toque em “Autorizar”.',
  }
}
