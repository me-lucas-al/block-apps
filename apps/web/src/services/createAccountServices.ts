import {
  type Authenticator,
  HttpAccountGateway,
  type HttpApiClient,
  HttpDeviceRepository,
  HttpProfilePhotoGateway,
  type LocalUserSession,
  type ProfilePhotoGateway,
  type ReportedDeviceReader,
} from '@block-apps/api'
import { DeleteOwnAccountUseCase } from '../account/deletion/DeleteOwnAccountUseCase'
import { LeaveDeletedAccountUseCase } from '../account/deletion/LeaveDeletedAccountUseCase'
import { replacePath } from '../routing/navigation'
import { PATHS } from '../routing/routes'
import { EndLostSessionUseCase } from '../session/EndLostSessionUseCase'

export type AccountServices = {
  readonly deviceReader: ReportedDeviceReader
  readonly profilePhoto: ProfilePhotoGateway
  readonly deleteOwnAccount: DeleteOwnAccountUseCase
  readonly leaveDeletedAccount: LeaveDeletedAccountUseCase
  readonly endLostSession: EndLostSessionUseCase
  readonly reloadSession: () => Promise<void>
}

export function createAccountServices(
  apiClient: HttpApiClient,
  authenticator: Authenticator,
  userSession: LocalUserSession,
): AccountServices {
  const reloadSession = () => userSession.reloadFromStorage()
  const leaveDeletedAccount = new LeaveDeletedAccountUseCase(authenticator, () =>
    replacePath(PATHS.accountDeleted),
  )
  return {
    deviceReader: new HttpDeviceRepository(apiClient),
    profilePhoto: new HttpProfilePhotoGateway(apiClient),
    deleteOwnAccount: new DeleteOwnAccountUseCase(new HttpAccountGateway(apiClient), userSession),
    leaveDeletedAccount,
    endLostSession: new EndLostSessionUseCase({ leaveDeletedAccount, userSession, reloadSession }),
    reloadSession,
  }
}
