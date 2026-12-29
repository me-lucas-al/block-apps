import type { PrivateWindowsPort } from '../../../ports/browser/PrivateWindowsPort'

export class ChromePrivateWindowsPort implements PrivateWindowsPort {
  async listPrivateWindowIds(): Promise<number[]> {
    if (!chrome.windows) return []
    const openWindows = await chrome.windows.getAll()
    return openWindows
      .filter((openWindow) => openWindow.incognito)
      .map((openWindow) => openWindow.id)
      .filter((windowId): windowId is number => windowId !== undefined)
  }

  async closeWindow(windowId: number): Promise<void> {
    await chrome.windows.remove(windowId)
  }
}
