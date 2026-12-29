export function hideTechnicalText(failure: unknown, explanation: string, fallbackMessage: string): string {
  const repeatsTechnicalText = failure instanceof Error && explanation === failure.message
  return repeatsTechnicalText ? fallbackMessage : explanation
}
