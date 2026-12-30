export type ExampleApp = {
  readonly name: string
  readonly closingHour: string | null
}

export const EXAMPLE_APPS: readonly ExampleApp[] = [
  { name: 'Instagram', closingHour: '13h' },
  { name: 'TikTok', closingHour: null },
  { name: 'YouTube', closingHour: null },
  { name: 'X', closingHour: null },
  { name: 'Facebook', closingHour: null },
  { name: 'Reddit', closingHour: null },
  { name: 'Netflix', closingHour: null },
  { name: 'Jogos', closingHour: null },
  { name: 'Loja', closingHour: null },
]
