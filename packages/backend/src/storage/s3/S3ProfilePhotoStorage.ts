import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import type {
  PhotoContentType,
  ProfilePhotoStorage,
} from '../../profile-photo/contracts/ProfilePhotoStorage'

const UPLOAD_EXPIRY_SECONDS = 300
const READ_EXPIRY_SECONDS = 3600

function avatarObjectKey(userId: string): string {
  return `avatars/${userId}`
}

function isMissingObjectError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false
  const serviceError = error as { name?: string; $metadata?: { httpStatusCode?: number } }
  const status = serviceError.$metadata?.httpStatusCode
  return serviceError.name === 'NotFound' || status === 404 || status === 403
}

export class S3ProfilePhotoStorage implements ProfilePhotoStorage {
  constructor(
    private readonly client: S3Client,
    private readonly bucketName: string,
  ) {}

  createUploadUrl(userId: string, contentType: PhotoContentType): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: avatarObjectKey(userId),
      ContentType: contentType,
      CacheControl: 'no-cache',
    })
    return getSignedUrl(this.client, command, { expiresIn: UPLOAD_EXPIRY_SECONDS })
  }

  async createReadUrl(userId: string): Promise<string | null> {
    const key = avatarObjectKey(userId)
    try {
      await this.client.send(new HeadObjectCommand({ Bucket: this.bucketName, Key: key }))
    } catch (error) {
      if (isMissingObjectError(error)) return null
      throw error
    }
    const command = new GetObjectCommand({ Bucket: this.bucketName, Key: key })
    return getSignedUrl(this.client, command, { expiresIn: READ_EXPIRY_SECONDS })
  }

  async deletePhoto(userId: string): Promise<void> {
    await this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucketName, Key: avatarObjectKey(userId) }),
    )
  }
}
