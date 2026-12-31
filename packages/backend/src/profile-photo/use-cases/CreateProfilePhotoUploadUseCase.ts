import { ValidationError } from '../../domain/errors/ValidationError'
import { isPhotoContentType, type ProfilePhotoStorage } from '../contracts/ProfilePhotoStorage'

export class CreateProfilePhotoUploadUseCase {
  constructor(private readonly storage: ProfilePhotoStorage) {}

  async createUploadUrl(userId: string, contentType: unknown): Promise<{ readonly uploadUrl: string }> {
    if (!isPhotoContentType(contentType)) {
      throw new ValidationError('unsupported photo content type')
    }
    const uploadUrl = await this.storage.createUploadUrl(userId, contentType)
    return { uploadUrl }
  }
}
