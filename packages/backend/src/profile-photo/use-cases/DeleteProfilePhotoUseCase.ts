import type { ProfilePhotoStorage } from '../contracts/ProfilePhotoStorage'

export class DeleteProfilePhotoUseCase {
  constructor(private readonly storage: ProfilePhotoStorage) {}

  async deleteProfilePhoto(userId: string): Promise<void> {
    await this.storage.deletePhoto(userId)
  }
}
