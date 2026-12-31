import type { Unsubscribe } from '../subscription/Unsubscribe'
import { RuleProtectionCancelledError } from './RuleProtectionCancelledError'

export type RuleProtectionPromptRequest = {
  readonly questions: readonly string[]
  readonly errorMessage: string | null
  readonly submitPassword: (password: string) => void
  readonly cancel: () => void
  readonly recoverPassword: (answers: readonly string[], newPassword: string) => Promise<void>
}

export class RuleProtectionPromptChannel {
  private activePrompt: RuleProtectionPromptRequest | null = null
  private readonly listeners = new Set<(prompt: RuleProtectionPromptRequest | null) => void>()

  currentPrompt(): RuleProtectionPromptRequest | null {
    return this.activePrompt
  }

  subscribe(listener: (prompt: RuleProtectionPromptRequest | null) => void): Unsubscribe {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  askForPassword(
    questions: readonly string[],
    errorMessage: string | null,
    recoverPassword: (answers: readonly string[], newPassword: string) => Promise<void>,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const close = () => this.publish(null)
      this.publish({
        questions,
        errorMessage,
        submitPassword: (password) => {
          close()
          resolve(password)
        },
        cancel: () => {
          close()
          reject(new RuleProtectionCancelledError())
        },
        recoverPassword,
      })
    })
  }

  private publish(prompt: RuleProtectionPromptRequest | null): void {
    this.activePrompt = prompt
    for (const listener of this.listeners) listener(prompt)
  }
}
