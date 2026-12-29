import type { ProtectionDisclosure } from '../../../ports/protection/ProtectionPort'

export const ACCESSIBILITY_DISCLOSURE: ProtectionDisclosure = {
  version: 1,
  title: 'Uso da API de Acessibilidade',
  introduction:
    'O Block Apps usa a API de Acessibilidade do Android para aplicar os bloqueios que você escolheu. ' +
    'Leia o que ela permite ao app antes de decidir.',
  sections: [
    {
      heading: 'Para que serve',
      paragraphs: [
        'Detectar qual app está aberto e bloquear os apps que você escolheu.',
        'Nos navegadores, bloquear sites adultos, pesquisas com palavras bloqueadas e abas anônimas.',
        'Com o bloqueio de conteúdo adulto ou de abas anônimas ligado, bloquear por inteiro os navegadores sem suporte.',
        'Quando algo está bloqueado, o Block Apps sai do app ou abre uma página em branco e mostra um aviso.',
      ],
    },
    {
      heading: 'O que é lido',
      paragraphs: [
        'O nome de identificação do app que está aberto.',
        'Nos navegadores compatíveis, o texto da barra de endereço, que pode ser um site ou uma pesquisa, e os sinais de que a aba é anônima.',
        'Nos navegadores, com o bloqueio de abas anônimas ligado, o texto e a descrição do elemento em que você toca, só para reconhecer o comando de abrir uma delas.',
      ],
    },
    {
      heading: 'O que acontece com essas informações',
      paragraphs: [
        'São comparadas com as suas regras no próprio aparelho e descartadas em seguida.',
        'Nada do que é lido é guardado, enviado para fora do aparelho ou compartilhado.',
      ],
    },
    {
      heading: 'Você decide',
      paragraphs: [
        'Você pode desativar o serviço quando quiser nas configurações do Android, em Acessibilidade. Sem ele, os bloqueios param de funcionar.',
        'Se tocar em "Agora não", nada muda: o serviço desligado continua desligado, e o que já estava ligado continua ligado até você desativar.',
      ],
    },
  ],
}
