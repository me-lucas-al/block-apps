import type {
  RuleProtectionGateway,
  RuleProtectionStatus,
  SecurityQuestionInput,
} from '../repositories/contracts/RuleProtectionGateway'
import type { Unsubscribe } from '../subscription/Unsubscribe'
import {
  isRuleProtectionPasswordInvalid,
  isRuleProtectionPasswordRequired,
} from './ruleProtectionErrors'
import type { RuleProtectionPasswordCarrier } from './RuleProtectionPasswordCarrier'
import {
  RuleProtectionPromptChannel,
  type RuleProtectionPromptRequest,
} from './RuleProtectionPromptChannel'

export class RuleProtectionCoordinator {
  private status: RuleProtectionStatus | null = null
  private readonly statusListeners = new Set<(status: RuleProtectionStatus) => void>()
  private readonly promptChannel = new RuleProtectionPromptChannel()

  constructor(
    private readonly gateway: RuleProtectionGateway,
    private readonly carrier: RuleProtectionPasswordCarrier,
  ) {}

  currentStatus(): RuleProtectionStatus | null {
    return this.status
  }

  currentPrompt(): RuleProtectionPromptRequest | null {
    return this.promptChannel.currentPrompt()
  }

  subscribeStatus(listener: (status: RuleProtectionStatus) => void): Unsubscribe {
    this.statusListeners.add(listener)
    return () => this.statusListeners.delete(listener)
  }

  subscribePrompt(listener: (prompt: RuleProtectionPromptRequest | null) => void): Unsubscribe {
    return this.promptChannel.subscribe(listener)
  }

  async refreshStatus(): Promise<RuleProtectionStatus> {
    return this.publishStatus(await this.gateway.readStatus())
  }

  async enable(
    password: string,
    securityQuestions: readonly SecurityQuestionInput[],
  ): Promise<RuleProtectionStatus> {
    return this.publishStatus(await this.gateway.enable(password, securityQuestions))
  }

  async disable(password: string): Promise<RuleProtectionStatus> {
    return this.publishStatus(await this.gateway.disable(password))
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<RuleProtectionStatus> {
    return this.publishStatus(await this.gateway.changePassword(currentPassword, newPassword))
  }

  async recoverPassword(answers: readonly string[], newPassword: string): Promise<RuleProtectionStatus> {
    return this.publishStatus(await this.gateway.recoverPassword(answers, newPassword))
  }

  async runProtected<T>(action: () => Promise<T>): Promise<T> {
    const status = this.status ?? (await this.refreshStatus().catch(() => null))
    if (!status?.enabled) {
      try {
        return await action()
      } catch (failure) {
        if (!isRuleProtectionPasswordRequired(failure)) throw failure
        return this.promptAndRun(action)
      }
    }
    return this.promptAndRun(action)
  }

  private async promptAndRun<T>(action: () => Promise<T>): Promise<T> {
    const latest = await this.refreshStatus()
    if (!latest.enabled) return action()
    let errorMessage: string | null = null
    while (true) {
      const password = await this.promptChannel.askForPassword(
        latest.questions,
        errorMessage,
        async (answers, newPassword) => {
          await this.recoverPassword(answers, newPassword)
        },
      )
      try {
        return await this.carrier.withPassword(password, action)
      } catch (failure) {
        if (!isRuleProtectionPasswordInvalid(failure)) throw failure
        errorMessage = 'Senha de proteção incorreta.'
      }
    }
  }

  private publishStatus(next: RuleProtectionStatus): RuleProtectionStatus {
    this.status = next
    for (const listener of this.statusListeners) listener(next)
    return next
  }
}
