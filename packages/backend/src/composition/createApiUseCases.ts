import { CheckAccountDeletionUseCase } from '../accounts/use-cases/CheckAccountDeletionUseCase'
import { RuleChangeScheduler } from '../cooldown/scheduling/RuleChangeScheduler'
import { CancelPendingChangeUseCase } from '../cooldown/use-cases/CancelPendingChangeUseCase'
import { ListPendingChangesUseCase } from '../cooldown/use-cases/ListPendingChangesUseCase'
import { RequestRuleRemovalUseCase } from '../cooldown/use-cases/RequestRuleRemovalUseCase'
import { RequestRuleUpdateUseCase } from '../cooldown/use-cases/RequestRuleUpdateUseCase'
import { RequestSelectionRemovalUseCase } from '../cooldown/use-cases/RequestSelectionRemovalUseCase'
import { ChangeDnsTimeZoneUseCase } from '../dns/use-cases/ChangeDnsTimeZoneUseCase'
import { CreateDnsProfileUseCase } from '../dns/use-cases/CreateDnsProfileUseCase'
import { EnsureDnsProfileUseCase } from '../dns/use-cases/EnsureDnsProfileUseCase'
import { RotateDnsTokenUseCase } from '../dns/use-cases/RotateDnsTokenUseCase'
import { BuildDnsProfileUseCase } from '../dns/use-cases/BuildDnsProfileUseCase'
import { generateDnsToken, type DnsTokenGenerator } from '../dns/token/generateDnsToken'
import { ListDevicesUseCase } from '../devices/use-cases/ListDevicesUseCase'
import { ReportDeviceStatusUseCase } from '../devices/use-cases/ReportDeviceStatusUseCase'
import type { Clock } from '../domain/time/Clock'
import type { ApiUseCases } from '../http/app/ApiUseCases'
import { ChangeRuleProtectionPasswordUseCase } from '../rule-protection/use-cases/ChangeRuleProtectionPasswordUseCase'
import { DisableRuleProtectionUseCase } from '../rule-protection/use-cases/DisableRuleProtectionUseCase'
import { EnableRuleProtectionUseCase } from '../rule-protection/use-cases/EnableRuleProtectionUseCase'
import { ReadRuleProtectionUseCase } from '../rule-protection/use-cases/ReadRuleProtectionUseCase'
import { RecoverRuleProtectionPasswordUseCase } from '../rule-protection/use-cases/RecoverRuleProtectionPasswordUseCase'
import { VerifyRuleProtectionPasswordUseCase } from '../rule-protection/use-cases/VerifyRuleProtectionPasswordUseCase'
import { CreateBlockRuleUseCase } from '../rules/use-cases/CreateBlockRuleUseCase'
import { InitializeRuleCountUseCase } from '../rules/quota/InitializeRuleCountUseCase'
import { ListBlockRulesUseCase } from '../rules/use-cases/ListBlockRulesUseCase'
import { TightenRuleUseCase } from '../rules/use-cases/TightenRuleUseCase'
import type { ApiStores } from './ApiStores'
import { createApplyDueChangesForUserUseCase } from './createApplyDueChangesForUserUseCase'
import { createGroupAndPhotoUseCases } from './createGroupAndPhotoUseCases'

export type DnsOptions = {
  readonly generateToken?: DnsTokenGenerator
  readonly dnsHost?: string
}

export function createApiUseCases(
  stores: ApiStores,
  clock: Clock,
  maxRulesPerUser: number,
  dnsOptions: DnsOptions = {},
): ApiUseCases {
  const generateToken = dnsOptions.generateToken ?? generateDnsToken
  const applyDueChangesForUser = createApplyDueChangesForUserUseCase(stores, clock)
  const ruleChangeScheduler = new RuleChangeScheduler(
    stores.blockRuleStore,
    stores.pendingChangeStore,
    stores.cooldownSettingsStore,
    applyDueChangesForUser,
    clock,
  )
  return {
    checkAccountDeletion: new CheckAccountDeletionUseCase(stores.deletedAccountStore),
    createBlockRule: new CreateBlockRuleUseCase(
      stores.blockRuleStore,
      new InitializeRuleCountUseCase(stores.blockRuleStore, stores.ruleCountStore),
      maxRulesPerUser,
    ),
    listBlockRules: new ListBlockRulesUseCase(stores.blockRuleStore),
    requestRuleUpdate: new RequestRuleUpdateUseCase(
      stores.blockRuleStore,
      new TightenRuleUseCase(stores.blockRuleStore),
      ruleChangeScheduler,
    ),
    requestRuleRemoval: new RequestRuleRemovalUseCase(ruleChangeScheduler),
    requestSelectionRemoval: new RequestSelectionRemovalUseCase(ruleChangeScheduler),
    listPendingChanges: new ListPendingChangesUseCase(stores.pendingChangeStore),
    applyDueChangesForUser,
    cancelPendingChange: new CancelPendingChangeUseCase(stores.pendingChangeStore),
    listDevices: new ListDevicesUseCase(stores.deviceStore),
    reportDeviceStatus: new ReportDeviceStatusUseCase(stores.deviceStore, clock),
    ensureDnsProfile: new EnsureDnsProfileUseCase(
      stores.dnsSettingsStore,
      new CreateDnsProfileUseCase(stores.dnsSettingsStore, generateToken, clock),
      new ChangeDnsTimeZoneUseCase(stores.dnsSettingsStore),
    ),
    rotateDnsToken: new RotateDnsTokenUseCase(stores.dnsSettingsStore, generateToken, clock),
    buildDnsProfile: new BuildDnsProfileUseCase(stores.dnsSettingsStore, dnsOptions.dnsHost),
    readRuleProtection: new ReadRuleProtectionUseCase(stores.ruleProtectionStore),
    enableRuleProtection: new EnableRuleProtectionUseCase(stores.ruleProtectionStore, clock),
    disableRuleProtection: new DisableRuleProtectionUseCase(stores.ruleProtectionStore),
    changeRuleProtectionPassword: new ChangeRuleProtectionPasswordUseCase(
      stores.ruleProtectionStore,
      clock,
    ),
    recoverRuleProtectionPassword: new RecoverRuleProtectionPasswordUseCase(
      stores.ruleProtectionStore,
      clock,
    ),
    verifyRuleProtectionPassword: new VerifyRuleProtectionPasswordUseCase(stores.ruleProtectionStore),
    ...createGroupAndPhotoUseCases(stores, clock),
  }
}
