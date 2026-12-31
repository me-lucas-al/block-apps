export const ALLOWED_PHOTO_CONTENT_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const

export type PhotoContentType = (typeof ALLOWED_PHOTO_CONTENT_TYPES)[number]

export function isPhotoContentType(value: unknown): value is PhotoContentType {
  return (
    typeof value === 'string' &&
    ALLOWED_PHOTO_CONTENT_TYPES.includes(value as PhotoContentType)
  )
}

export interface ProfilePhotoStorage {
  createUploadUrl(userId: string, contentType: PhotoContentType): Promise<string>
  createReadUrl(userId: string): Promise<string | null>
  deletePhoto(userId: string): Promise<void>
}
