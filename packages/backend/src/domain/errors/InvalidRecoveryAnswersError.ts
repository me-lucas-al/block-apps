export class InvalidRecoveryAnswersError extends Error {
  readonly code = 'rule-protection-recovery-invalid'

  constructor() {
    super('Uma ou mais respostas de recuperação estão incorretas.')
    this.name = 'InvalidRecoveryAnswersError'
  }
}
