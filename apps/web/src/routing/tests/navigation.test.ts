import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isPlainLeftClick } from '../isPlainLeftClick'
import { navigateTo, readCurrentPath, replacePath, watchCurrentPath } from '../navigation'

function createFakeWindow() {
  const location = { pathname: '/' }
  const changePath = vi.fn((_state: unknown, _title: string, path: string) => {
    location.pathname = path
  })
  const history = { pushState: changePath, replaceState: vi.fn(changePath) }
  return Object.assign(new EventTarget(), { location, history })
}

describe('navigation', () => {
  let fakeWindow: ReturnType<typeof createFakeWindow>

  beforeEach(() => {
    fakeWindow = createFakeWindow()
    vi.stubGlobal('window', fakeWindow)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('opens a path and tells who is watching', () => {
    const onPathChanged = vi.fn()
    watchCurrentPath(onPathChanged)
    navigateTo('/termos')

    expect(readCurrentPath()).toBe('/termos')
    expect(onPathChanged).toHaveBeenCalledOnce()
  })

  it('does not add a history entry for the current path', () => {
    navigateTo('/')

    expect(fakeWindow.history.pushState).not.toHaveBeenCalled()
  })

  it('replaces the current history entry', () => {
    replacePath('/conta')

    expect(fakeWindow.history.replaceState).toHaveBeenCalledOnce()
    expect(readCurrentPath()).toBe('/conta')
  })

  it('follows the browser back button until it stops watching', () => {
    const onPathChanged = vi.fn()
    const stopWatching = watchCurrentPath(onPathChanged)
    fakeWindow.dispatchEvent(new Event('popstate'))
    stopWatching()
    fakeWindow.dispatchEvent(new Event('popstate'))

    expect(onPathChanged).toHaveBeenCalledOnce()
  })
})

describe('isPlainLeftClick', () => {
  const plainClick = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false }

  it('leaves new tab clicks to the browser', () => {
    expect(isPlainLeftClick(plainClick)).toBe(true)
    expect(isPlainLeftClick({ ...plainClick, ctrlKey: true })).toBe(false)
    expect(isPlainLeftClick({ ...plainClick, button: 1 })).toBe(false)
  })
})
