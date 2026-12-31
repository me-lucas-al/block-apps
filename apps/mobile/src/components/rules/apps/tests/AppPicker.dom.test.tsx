import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AppPicker } from '../AppPicker'

vi.mock('react-native', () => import('../../../../../tests/helpers/reactNativeStub'))

describe('AppPicker', () => {
  afterEach(cleanup)

  it('shows only installed apps with their icons and ignores non-installed suggestions', () => {
    const onSelect = vi.fn()
    render(
      <AppPicker
        installedApps={[
          {
            packageName: 'com.instagram.android',
            label: 'Instagram',
            iconUri: 'file:///cache/app-icons/com.instagram.android.png',
          },
        ]}
        suggestions={[
          { packageName: 'com.zhiliaoapp.musically', label: 'TikTok', category: 'social' },
        ]}
        labelFor={(pkg) => pkg}
        selectedPackage={null}
        onSelect={onSelect}
      />,
    )

    expect(screen.queryByText('Instagram')).not.toBeNull()
    expect(screen.queryByText('TikTok')).toBeNull()
    const icon = document.querySelector('img')
    expect(icon?.getAttribute('src')).toBe('file:///cache/app-icons/com.instagram.android.png')

    fireEvent.click(screen.getByRole('radio'))
    expect(onSelect).toHaveBeenCalledWith('com.instagram.android')
  })
})
