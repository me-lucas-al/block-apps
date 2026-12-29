import { darkColors } from '../colors/darkColors'
import { lightColors } from '../colors/lightColors'
import { shutColors } from '../colors/shutColors'
import { motion } from '../scale/motion'
import { minimumTouchTarget, radius } from '../scale/shape'
import { spacing } from '../scale/spacing'
import { fontFamily, fontSize } from '../scale/typography'

const ROOT_FONT_SIZE = 16

function toKebabCase(tokenName: string): string {
  return tokenName.replace(/[A-Z]/g, (capital) => `-${capital.toLowerCase()}`)
}

function toRem(pixels: number): string {
  return `${pixels / ROOT_FONT_SIZE}rem`
}

function declareTokens<Token extends string | number>(
  prefix: string,
  tokens: Readonly<Record<string, Token>>,
  formatToken: (token: Token) => string = String,
): string[] {
  return Object.entries(tokens).map(
    ([name, token]) => `--${prefix}-${toKebabCase(name)}: ${formatToken(token)};`,
  )
}

function renderRootBlock(declarations: readonly string[], indentation = ''): string {
  const lines = declarations.map((declaration) => `${indentation}  ${declaration}`)
  return [`${indentation}:root {`, ...lines, `${indentation}}`].join('\n')
}

export function renderTokensCss(): string {
  const { easing, ...durations } = motion
  const sharedDeclarations = [
    'color-scheme: light dark;',
    ...declareTokens('color', lightColors),
    ...declareTokens('shut', shutColors),
    ...declareTokens('space', spacing, toRem),
    ...declareTokens('radius', radius, (pixels) => `${pixels}px`),
    `--touch-target: ${toRem(minimumTouchTarget)};`,
    ...declareTokens('text', fontSize, toRem),
    ...declareTokens('font', fontFamily),
    ...declareTokens('duration', durations, (milliseconds) => `${milliseconds}ms`),
    `--easing: ${easing};`,
  ]
  const darkBlock = renderRootBlock(declareTokens('color', darkColors), '  ')

  return `${renderRootBlock(sharedDeclarations)}\n\n@media (prefers-color-scheme: dark) {\n${darkBlock}\n}\n`
}
