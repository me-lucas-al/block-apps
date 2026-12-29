import { useCallback, useEffect, useState } from 'react'
import type { AdminUser, CreateUserInput, UpdateUserInput } from '../ports/userTypes'
import { useServices } from '../services/ServicesContext'
import { describeFailure } from '../users/adminErrorMessage'

export function useUsers() {
  const { users: gateway } = useServices()
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [retrying, setRetrying] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)

  const reloadUsers = useCallback(async () => {
    try {
      setUsers(await gateway.list())
      setLoadError(null)
    } catch (failure) {
      setLoadError(describeFailure(failure))
    } finally {
      setLoading(false)
    }
  }, [gateway])

  const changeUsersThenReload = useCallback(
    async (change: () => Promise<unknown>): Promise<void> => {
      try {
        await change()
      } finally {
        await reloadUsers()
      }
    },
    [reloadUsers],
  )

  const retryLoadingUsers = async () => {
    if (retrying) return
    setRetrying(true)
    await reloadUsers()
    setRetrying(false)
  }

  useEffect(() => {
    void reloadUsers()
  }, [reloadUsers])

  return {
    users,
    loading,
    loadError,
    retrying,
    retryLoadingUsers,
    create: (newUser: CreateUserInput) => changeUsersThenReload(() => gateway.create(newUser)),
    update: (userId: string, changes: UpdateUserInput) =>
      changeUsersThenReload(() => gateway.update(userId, changes)),
    remove: (userId: string) => changeUsersThenReload(() => gateway.remove(userId)),
  }
}
