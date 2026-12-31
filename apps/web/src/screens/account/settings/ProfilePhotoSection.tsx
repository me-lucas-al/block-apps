import { describeApiFailure, type ProfilePhotoContentType } from '@block-apps/api'
import { type ChangeEvent, useEffect, useState } from 'react'
import { useServices } from '../../../services/ServicesContext'

const SUPPORTED_TYPES = new Set<string>(['image/jpeg', 'image/png', 'image/webp'])
const MAX_FILE_BYTES = 5 * 1024 * 1024

type ProfilePhotoSectionProps = {
  readonly email: string
}

export function ProfilePhotoSection({ email }: ProfilePhotoSectionProps) {
  const { profilePhoto } = useServices()
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    void profilePhoto.readPhotoUrl().then(setPhotoUrl).catch(() => undefined)
  }, [profilePhoto])

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!SUPPORTED_TYPES.has(file.type)) {
      setError('Use uma imagem JPG, PNG ou WebP.')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('A imagem deve ter no máximo 5 MB.')
      return
    }
    setError(null)
    setBusy(true)
    try {
      const uploadUrl = await profilePhoto.createUploadUrl(file.type as ProfilePhotoContentType)
      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      })
      if (!uploadResponse.ok) throw new Error('upload failed')
      setPhotoUrl(await profilePhoto.readPhotoUrl())
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setBusy(false)
    }
  }

  const handleRemove = async () => {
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

  const initial = (email.trim()[0] ?? 'P').toUpperCase()

  return (
    <section className="card settings__section">
      <h2>Foto de perfil</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        {photoUrl ? (
          <img src={photoUrl} alt="Foto de perfil" style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--color-sunken)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '24px' }}>
            {initial}
          </div>
        )}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <label className="button button--quiet" style={{ cursor: busy ? 'wait' : 'pointer' }}>
            {busy ? 'Enviando…' : 'Alterar foto'}
            <input id="profile-photo-file" name="profilePhoto" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={(e) => void handleFileChange(e)} style={{ display: 'none' }} />
          </label>
          {photoUrl && (
            <button type="button" className="button button--danger-text" disabled={busy} onClick={() => void handleRemove()}>
              Remover foto
            </button>
          )}
        </div>
      </div>
      {error && <p className="notice notice--danger">{error}</p>}
    </section>
  )
}
