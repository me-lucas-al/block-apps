import type { ProtectionDisclosure } from '../../../ports/protection/ProtectionPort'

export const ACCESSIBILITY_DISCLOSURE: ProtectionDisclosure = {
  title: 'Uso do serviço de acessibilidade',
  message:
    'O Block Apps usa o serviço de acessibilidade do Android para saber qual app está aberto e, nos navegadores, ' +
    'ler a barra de endereço e identificar abas anônimas. ' +
    'Isso serve só para aplicar os bloqueios que você escolheu. ' +
    'O que é lido na tela não é guardado nem enviado para fora do aparelho.',
}
