import type { CheckAccountDeletionUseCase } from '../../accounts/use-cases/CheckAccountDeletionUseCase'
import type { ApplyDueChangesForUserUseCase } from '../../cooldown/use-cases/ApplyDueChangesForUserUseCase'
import type { CancelPendingChangeUseCase } from '../../cooldown/use-cases/CancelPendingChangeUseCase'
import type { ListPendingChangesUseCase } from '../../cooldown/use-cases/ListPendingChangesUseCase'
import type { RequestRuleRemovalUseCase } from '../../cooldown/use-cases/RequestRuleRemovalUseCase'
import type { RequestRuleUpdateUseCase } from '../../cooldown/use-cases/RequestRuleUpdateUseCase'
import type { RequestSelectionRemovalUseCase } from '../../cooldown/use-cases/RequestSelectionRemovalUseCase'
import type { BuildDnsProfileUseCase } from '../../dns/use-cases/BuildDnsProfileUseCase'
import type { EnsureDnsProfileUseCase } from '../../dns/use-cases/EnsureDnsProfileUseCase'
import type { RotateDnsTokenUseCase } from '../../dns/use-cases/RotateDnsTokenUseCase'
import type { ListDevicesUseCase } from '../../devices/use-cases/ListDevicesUseCase'
import type { ReportDeviceStatusUseCase } from '../../devices/use-cases/ReportDeviceStatusUseCase'
import type { ChangeRuleProtectionPasswordUseCase } from '../../rule-protection/use-cases/ChangeRuleProtectionPasswordUseCase'
import type { DisableRuleProtectionUseCase } from '../../rule-protection/use-cases/DisableRuleProtectionUseCase'
import type { EnableRuleProtectionUseCase } from '../../rule-protection/use-cases/EnableRuleProtectionUseCase'
import type { ReadRuleProtectionUseCase } from '../../rule-protection/use-cases/ReadRuleProtectionUseCase'
import type { RecoverRuleProtectionPasswordUseCase } from '../../rule-protection/use-cases/RecoverRuleProtectionPasswordUseCase'
import type { VerifyRuleProtectionPasswordUseCase } from '../../rule-protection/use-cases/VerifyRuleProtectionPasswordUseCase'
import type { CreateBlockGroupUseCase } from '../../groups/use-cases/CreateBlockGroupUseCase'
import type { DeleteBlockGroupUseCase } from '../../groups/use-cases/DeleteBlockGroupUseCase'
import type { ListBlockGroupsUseCase } from '../../groups/use-cases/ListBlockGroupsUseCase'
import type { UpdateBlockGroupUseCase } from '../../groups/use-cases/UpdateBlockGroupUseCase'
import type { CreateProfilePhotoUploadUseCase } from '../../profile-photo/use-cases/CreateProfilePhotoUploadUseCase'
import type { DeleteProfilePhotoUseCase } from '../../profile-photo/use-cases/DeleteProfilePhotoUseCase'
import type { ReadProfilePhotoUseCase } from '../../profile-photo/use-cases/ReadProfilePhotoUseCase'
import type { CreateBlockRuleUseCase } from '../../rules/use-cases/CreateBlockRuleUseCase'
import type { ListBlockRulesUseCase } from '../../rules/use-cases/ListBlockRulesUseCase'

export type ApiUseCases = {
  readonly checkAccountDeletion: CheckAccountDeletionUseCase
  readonly createBlockRule: CreateBlockRuleUseCase
  readonly listBlockRules: ListBlockRulesUseCase
  readonly requestRuleUpdate: RequestRuleUpdateUseCase
  readonly requestRuleRemoval: RequestRuleRemovalUseCase
  readonly requestSelectionRemoval: RequestSelectionRemovalUseCase
  readonly listPendingChanges: ListPendingChangesUseCase
  readonly applyDueChangesForUser: ApplyDueChangesForUserUseCase
  readonly cancelPendingChange: CancelPendingChangeUseCase
  readonly listDevices: ListDevicesUseCase
  readonly reportDeviceStatus: ReportDeviceStatusUseCase
  readonly ensureDnsProfile: EnsureDnsProfileUseCase
  readonly rotateDnsToken: RotateDnsTokenUseCase
  readonly buildDnsProfile: BuildDnsProfileUseCase
  readonly readRuleProtection: ReadRuleProtectionUseCase
  readonly enableRuleProtection: EnableRuleProtectionUseCase
  readonly disableRuleProtection: DisableRuleProtectionUseCase
  readonly changeRuleProtectionPassword: ChangeRuleProtectionPasswordUseCase
  readonly recoverRuleProtectionPassword: RecoverRuleProtectionPasswordUseCase
  readonly verifyRuleProtectionPassword: VerifyRuleProtectionPasswordUseCase
  readonly listBlockGroups: ListBlockGroupsUseCase
  readonly createBlockGroup: CreateBlockGroupUseCase
  readonly updateBlockGroup: UpdateBlockGroupUseCase
  readonly deleteBlockGroup: DeleteBlockGroupUseCase
  readonly readProfilePhoto: ReadProfilePhotoUseCase
  readonly createProfilePhotoUpload: CreateProfilePhotoUploadUseCase
  readonly deleteProfilePhoto: DeleteProfilePhotoUseCase
}
