import { S3Client } from '@aws-sdk/client-s3'
import type { ProfilePhotoStorage } from '../profile-photo/contracts/ProfilePhotoStorage'
import { NullProfilePhotoStorage } from '../storage/s3/NullProfilePhotoStorage'
import { S3ProfilePhotoStorage } from '../storage/s3/S3ProfilePhotoStorage'

export function createProfilePhotoStorage(
  environment: NodeJS.ProcessEnv = process.env,
): ProfilePhotoStorage {
  const bucketName = environment.PROFILE_PHOTOS_BUCKET?.trim()
  if (!bucketName) return new NullProfilePhotoStorage()
  return new S3ProfilePhotoStorage(new S3Client({}), bucketName)
}
