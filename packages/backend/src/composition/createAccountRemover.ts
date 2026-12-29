import { AccountRemover } from '../accounts/removal/AccountRemover'
import type { AdminCollaborators } from './createAdminUseCases'

export function createAccountRemover(collaborators: AdminCollaborators): AccountRemover {
  return new AccountRemover(
    collaborators.deletedAccountStore,
    collaborators.userDataEraser,
    collaborators.userRemover,
    () => new Date(),
  )
}
