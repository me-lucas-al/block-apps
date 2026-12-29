import { MAX_KEYWORD_LENGTH, type ScheduleError } from '@block-apps/core'

export type RuleDraftProblem =
  | 'invalid-app'
  | 'invalid-site'
  | 'invalid-keyword'
  | Exclude<ScheduleError, null>

const MESSAGE_BY_PROBLEM: Readonly<Record<RuleDraftProblem, string>> = {
  'invalid-app': 'Escolha um app da lista ou digite o nome do pacote, como com.exemplo.app.',
  'invalid-site': 'Digite um site válido, como youtube.com.',
  'invalid-keyword': `Digite uma palavra ou frase de 2 a ${MAX_KEYWORD_LENGTH} caracteres.`,
  'no-windows': 'Adicione pelo menos um horário liberado.',
  'no-days': 'Marque pelo menos um dia em cada horário.',
  'invalid-time': 'Preencha o início e o fim de cada horário.',
  'empty-window': 'O início e o fim de um horário não podem ser iguais.',
}

export class RuleDraftError extends Error {
  constructor(readonly problem: RuleDraftProblem) {
    super(MESSAGE_BY_PROBLEM[problem])
    this.name = 'RuleDraftError'
  }
}
