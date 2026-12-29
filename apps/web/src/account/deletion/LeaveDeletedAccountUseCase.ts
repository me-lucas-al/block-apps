import type { Authenticator } from '@block-apps/api'

export class LeaveDeletedAccountUseCase {
  constructor(
    private readonly authenticator: Pick<Authenticator, 'signOut'>,
    private readonly openConclusionPage: () => void,
  ) {}

  async leaveDeletedAccount(): Promise<void> {
    this.openConclusionPage()
    await this.authenticator.signOut().catch(() => undefined)
  }
}
