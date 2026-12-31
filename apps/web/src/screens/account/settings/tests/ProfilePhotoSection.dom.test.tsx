import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Services } from '../../../../services/createServices'
import { ServicesProvider } from '../../../../services/ServicesContext'
import { ProfilePhotoSection } from '../ProfilePhotoSection'

describe('ProfilePhotoSection', () => {
  afterEach(cleanup)

  it('loads existing photo URL and removes it when requested', async () => {
    const profilePhoto = {
      readPhotoUrl: vi.fn().mockResolvedValue('https://s3.test/avatars/u1'),
      createUploadUrl: vi.fn().mockResolvedValue('https://s3.test/put/u1'),
      deletePhoto: vi.fn().mockResolvedValue(undefined),
    }

    render(
      <ServicesProvider services={{ profilePhoto } as unknown as Services}>
        <ProfilePhotoSection email="user@example.com" />
      </ServicesProvider>,
    )

    const img = await screen.findByAltText('Foto de perfil')
    expect(img.getAttribute('src')).toBe('https://s3.test/avatars/u1')

    fireEvent.click(screen.getByRole('button', { name: 'Remover foto' }))
    await waitFor(() => expect(profilePhoto.deletePhoto).toHaveBeenCalledOnce())
    expect(screen.queryByAltText('Foto de perfil')).toBeNull()
  })
})
