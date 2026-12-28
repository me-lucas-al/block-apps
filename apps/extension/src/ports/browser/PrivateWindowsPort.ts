export interface PrivateWindowsPort {
  listPrivateWindowIds(): Promise<number[]>
  closeWindow(windowId: number): Promise<void>
}
