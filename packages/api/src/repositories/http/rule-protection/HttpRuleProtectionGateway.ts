import type { HttpApiClient } from '../../../http/client/HttpApiClient'
import type {
  RuleProtectionGateway,
  RuleProtectionStatus,
  SecurityQuestionInput,
} from '../../contracts/RuleProtectionGateway'

export class HttpRuleProtectionGateway implements RuleProtectionGateway {
  constructor(private readonly http: HttpApiClient) {}

  readStatus(): Promise<RuleProtectionStatus> {
    return this.http.get<RuleProtectionStatus>('/rule-protection')
  }

  enable(
    password: string,
    securityQuestions: readonly SecurityQuestionInput[],
  ): Promise<RuleProtectionStatus> {
    return this.http.post<RuleProtectionStatus>('/rule-protection/enable', {
      password,
      securityQuestions,
    })
  }

  disable(password: string): Promise<RuleProtectionStatus> {
    return this.http.post<RuleProtectionStatus>('/rule-protection/disable', { password })
  }

  changePassword(currentPassword: string, newPassword: string): Promise<RuleProtectionStatus> {
    return this.http.post<RuleProtectionStatus>('/rule-protection/change-password', {
      currentPassword,
      newPassword,
    })
  }

  recoverPassword(answers: readonly string[], newPassword: string): Promise<RuleProtectionStatus> {
    return this.http.post<RuleProtectionStatus>('/rule-protection/recover-password', {
      answers,
      newPassword,
    })
  }

  async verifyPassword(password: string): Promise<void> {
    await this.http.post<{ valid: boolean }>('/rule-protection/verify', { password })
  }
}
