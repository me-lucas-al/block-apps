import { describeApiFailure, type ProfilePhotoContentType } from '@block-apps/api'
import * as ImagePicker from 'expo-image-picker'
import { useCallback, useEffect, useState } from 'react'
import { useServices } from '../../services/ServicesContext'

function resolveContentType(mimeType: string | null | undefined): ProfilePhotoContentType {
  if (mimeType === 'image/png' || mimeType === 'image/webp') return mimeType
  return 'image/jpeg'
}

export function useProfilePhoto() {
  const { profilePhoto } = useServices()
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    try {
      setPhotoUrl(await profilePhoto.readPhotoUrl())
    } catch {
      return
    }
  }, [profilePhoto])

  useEffect(() => {
    void reload()
  }, [reload])

  const pickAndUpload = async () => {
    setError(null)
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!permission.granted) {
      setError('Permita acesso às fotos para escolher sua foto de perfil.')
      return
    }
    const selection = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    })
    const asset = selection.canceled ? null : selection.assets[0]
    if (!asset) return

    setBusy(true)
    try {
      const contentType = resolveContentType(asset.mimeType)
      const uploadUrl = await profilePhoto.createUploadUrl(contentType)
      const fileResponse = await fetch(asset.uri)
      const blob = await fileResponse.blob()
      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': contentType },
        body: blob,
      })
      if (!uploadResponse.ok) throw new Error('upload failed')
      await reload()
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    setError(null)
    setBusy(true)
    try {
      await profilePhoto.deletePhoto()
      setPhotoUrl(null)
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setBusy(false)
    }
  }

  return { photoUrl, busy, error, pickAndUpload, remove }
}
