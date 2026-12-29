import type { DeviceProtection } from './DeviceProtection'

export function describeExtensionProtection(incognitoAllowed: boolean | null): DeviceProtection {
  if (incognitoAllowed === null) {
    return {
      state: 'unknown',
      title: 'Permissão para abas anônimas não informada',
      explanation: 'Não dá para saber se os bloqueios valem nas abas anônimas deste navegador.',
      nextStep: 'Abra o navegador e entre na extensão para atualizar o estado.',
    }
  }
  if (incognitoAllowed) {
    return {
      state: 'on',
      title: 'Abas anônimas protegidas',
      explanation: 'A extensão também funciona nas abas anônimas deste navegador.',
      nextStep: null,
    }
  }
  return {
    state: 'off',
    title: 'Abas anônimas desprotegidas',
    explanation: 'A extensão funciona nas abas comuns, mas não nas anônimas: nelas, nada é bloqueado.',
    nextStep:
      'No navegador em que ela está instalada, clique no ícone do Block Apps e siga o botão do aviso “Modo anônimo desprotegido”.',
  }
}
