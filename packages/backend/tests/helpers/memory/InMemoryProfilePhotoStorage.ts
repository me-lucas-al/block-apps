import type {
  PhotoContentType,
  ProfilePhotoStorage,
} from '../../../src/profile-photo/contracts/ProfilePhotoStorage'

export class InMemoryProfilePhotoStorage implements ProfilePhotoStorage {
  private readonly uploaded = new Set<string>()

  async createUploadUrl(userId: string, contentType: PhotoContentType): Promise<string> {
    this.uploaded.add(userId)
    return `https://photos.test/upload/${userId}?type=${encodeURIComponent(contentType)}`
  }

  async createReadUrl(userId: string): Promise<string | null> {
    if (!this.uploaded.has(userId)) return null
    return `https://photos.test/avatars/${userId}`
  }

  async deletePhoto(userId: string): Promise<void> {
    this.uploaded.delete(userId)
  }
}
