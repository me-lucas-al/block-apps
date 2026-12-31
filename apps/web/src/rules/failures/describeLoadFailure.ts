export function describeLoadFailure(reason: string, showingEarlierRules: boolean): string {
  const failureText = `Não foi possível carregar as regras. ${reason}`
  return showingEarlierRules ? `${failureText} A lista abaixo pode estar desatualizada.` : failureText
}
