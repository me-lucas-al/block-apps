import { describeApiFailure } from '@block-apps/api'
import type { BlockGroup, NewBlockGroupInput } from '@block-apps/core'
import { useCallback, useEffect, useState } from 'react'
import { useServices } from '../../../services/ServicesContext'

export function useBlockGroups() {
  const { groupRepository } = useServices()
  const [groups, setGroups] = useState<BlockGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setError(null)
    try {
      setGroups(await groupRepository.listGroups())
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setLoading(false)
    }
  }, [groupRepository])

  useEffect(() => {
    void reload()
  }, [reload])

  const createGroup = async (input: NewBlockGroupInput) => {
    setError(null)
    const created = await groupRepository.createGroup(input)
    setGroups((previous) => [...previous, created])
  }

  const toggleGroup = async (group: BlockGroup) => {
    setError(null)
    try {
      const updated = await groupRepository.updateGroup(group.id, { enabled: !group.enabled })
      setGroups((previous) => previous.map((item) => (item.id === updated.id ? updated : item)))
    } catch (failure) {
      setError(describeApiFailure(failure))
    }
  }

  const removeGroup = async (groupId: string) => {
    setError(null)
    try {
      await groupRepository.deleteGroup(groupId)
      setGroups((previous) => previous.filter((item) => item.id !== groupId))
    } catch (failure) {
      setError(describeApiFailure(failure))
    }
  }

  return { groups, loading, error, createGroup, toggleGroup, removeGroup }
}
