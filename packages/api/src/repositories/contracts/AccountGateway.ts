export interface AccountGateway {
  deleteOwnAccount(): Promise<void>
  isAccountDeleted(userId: string): Promise<boolean>
}
