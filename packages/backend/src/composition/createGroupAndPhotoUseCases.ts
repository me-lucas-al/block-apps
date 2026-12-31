import type { Clock } from '../domain/time/Clock'
import { CreateBlockGroupUseCase } from '../groups/use-cases/CreateBlockGroupUseCase'
import { DeleteBlockGroupUseCase } from '../groups/use-cases/DeleteBlockGroupUseCase'
import { ListBlockGroupsUseCase } from '../groups/use-cases/ListBlockGroupsUseCase'
import { UpdateBlockGroupUseCase } from '../groups/use-cases/UpdateBlockGroupUseCase'
import { CreateProfilePhotoUploadUseCase } from '../profile-photo/use-cases/CreateProfilePhotoUploadUseCase'
import { DeleteProfilePhotoUseCase } from '../profile-photo/use-cases/DeleteProfilePhotoUseCase'
import { ReadProfilePhotoUseCase } from '../profile-photo/use-cases/ReadProfilePhotoUseCase'
import type { ApiStores } from './ApiStores'

export function createGroupAndPhotoUseCases(stores: ApiStores, clock: Clock) {
  return {
    listBlockGroups: new ListBlockGroupsUseCase(stores.blockGroupStore),
    createBlockGroup: new CreateBlockGroupUseCase(stores.blockGroupStore, clock),
    updateBlockGroup: new UpdateBlockGroupUseCase(stores.blockGroupStore, clock),
    deleteBlockGroup: new DeleteBlockGroupUseCase(stores.blockGroupStore),
    readProfilePhoto: new ReadProfilePhotoUseCase(stores.profilePhotoStorage),
    createProfilePhotoUpload: new CreateProfilePhotoUploadUseCase(stores.profilePhotoStorage),
    deleteProfilePhoto: new DeleteProfilePhotoUseCase(stores.profilePhotoStorage),
  }
}
