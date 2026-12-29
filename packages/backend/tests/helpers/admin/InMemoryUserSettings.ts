import type { CooldownSettingsStore } from '../../../src/cooldown/contracts/CooldownSettingsStore'
import type { CooldownSettingsWriter } from '../../../src/users/contracts/CooldownSettingsWriter'
import type { UserDataEraser } from '../../../src/users/contracts/UserDataEraser'

export class InMemoryUserSettings
  implements CooldownSettingsStore, CooldownSettingsWriter, UserDataEraser
{
  readonly cooldownHoursByUser = new Map<string, number>()
  readonly erasedUserIds: string[] = []
  failWrites = false
  failErasures = false

  async readCooldownHours(userId: string): Promise<number> {
    return this.cooldownHoursByUser.get(userId) ?? 24
  }

  async writeCooldownHours(userId: string, cooldownHours: number): Promise<void> {
    if (this.failWrites) throw new Error('injected failure')
    this.cooldownHoursByUser.set(userId, cooldownHours)
  }

  async eraseAllDataOf(userId: string): Promise<void> {
    if (this.failErasures) throw new Error('injected failure')
    this.erasedUserIds.push(userId)
  }
}
