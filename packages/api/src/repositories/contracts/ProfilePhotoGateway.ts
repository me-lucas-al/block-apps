export type ProfilePhotoContentType = 'image/jpeg' | 'image/png' | 'image/webp'

export interface ProfilePhotoGateway {
  readPhotoUrl(): Promise<string | null>
  createUploadUrl(contentType: ProfilePhotoContentType): Promise<string>
  deletePhoto(): Promise<void>
}
