import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { Alert } from 'react-native'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RuleDetailScreen } from '../RuleDetailScreen'

vi.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}))

vi.mock('react-native', async () => ({
  ...(await import('../../../tests/helpers/reactNativeStub')),
  KeyboardAvoidingView: ({ children }: { children?: ReactNode }) => <div>{children}</div>,
  ScrollView: ({ children }: { children?: ReactNode }) => <div>{children}</div>,
  BackHandler: { addEventListener: () => ({ remove: vi.fn() }) },
}))

describe('RuleDetailScreen', () => {
  afterEach(cleanup)

  it('confirms removal in Alert and calls onRemove', () => {
    const onRemove = vi.fn().mockResolvedValue(undefined)
    const alertSpy = vi.spyOn(Alert, 'alert').mockImplementation((_t, _m, buttons) => {
      buttons?.find((btn) => btn.text === 'Remover')?.onPress?.()
    })

    render(
      <RuleDetailScreen
        rule={{ id: 'r1', targetType: 'app', target: 'com.instagram.android', mode: 'always', windows: [] }}
        label="Instagram"
        pendingChange={undefined}
        onRemove={onRemove}
        onCancelChange={vi.fn()}
        onBack={vi.fn()}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Remover bloqueio' }))
    expect(alertSpy).toHaveBeenCalledOnce()
    expect(onRemove).toHaveBeenCalledWith('r1')
    alertSpy.mockRestore()
  })
})
