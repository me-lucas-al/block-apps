import type { ProfilePhotoStorage } from '../contracts/ProfilePhotoStorage'

export class ReadProfilePhotoUseCase {
  constructor(private readonly storage: ProfilePhotoStorage) {}

  async readProfilePhoto(userId: string): Promise<{ readonly photoUrl: string | null }> {
    const photoUrl = await this.storage.createReadUrl(userId)
    return { photoUrl }
  }
}
