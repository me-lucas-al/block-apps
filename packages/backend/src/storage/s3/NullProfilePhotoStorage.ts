import type {
  PhotoContentType,
  ProfilePhotoStorage,
} from '../../profile-photo/contracts/ProfilePhotoStorage'

export class NullProfilePhotoStorage implements ProfilePhotoStorage {
  async createUploadUrl(_userId: string, _contentType: PhotoContentType): Promise<string> {
    throw new Error('profile photo storage is not configured')
  }

  async createReadUrl(_userId: string): Promise<string | null> {
    return null
  }

  async deletePhoto(_userId: string): Promise<void> {
    return
  }
}
