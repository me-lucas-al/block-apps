import type { HttpApiClient } from '../../../http/client/HttpApiClient'
import type {
  ProfilePhotoContentType,
  ProfilePhotoGateway,
} from '../../contracts/ProfilePhotoGateway'

export class HttpProfilePhotoGateway implements ProfilePhotoGateway {
  constructor(private readonly client: HttpApiClient) {}

  async readPhotoUrl(): Promise<string | null> {
    const response = await this.client.get<{ readonly photoUrl: string | null }>('/profile/photo')
    return response.photoUrl
  }

  async createUploadUrl(contentType: ProfilePhotoContentType): Promise<string> {
    const response = await this.client.post<{ readonly uploadUrl: string }>(
      '/profile/photo/upload-url',
      { contentType },
    )
    return response.uploadUrl
  }

  deletePhoto(): Promise<void> {
    return this.client.delete<void>('/profile/photo')
  }
}
