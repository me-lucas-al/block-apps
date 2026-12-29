import type { BrowserProtectionTarget } from './browserProtections'

export type BrowserProtectionText = {
  readonly title: string
  readonly description: string
}

export const BROWSER_PROTECTION_TEXTS: Readonly<
  Record<BrowserProtectionTarget, BrowserProtectionText>
> = {
  'adult-content': {
    title: 'Bloquear conteúdo adulto',
    description: 'Bloqueia sites adultos conhecidos e pesquisas com palavras adultas.',
  },
  'private-browsing': {
    title: 'Bloquear aba anônima',
    description: 'Fecha abas e janelas anônimas assim que são abertas.',
  },
}
