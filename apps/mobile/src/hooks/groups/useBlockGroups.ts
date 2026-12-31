import { describeApiFailure } from '@block-apps/api'
import type { BlockGroup, NewBlockGroupInput, UpdateBlockGroupInput } from '@block-apps/core'
import { useCallback, useEffect, useState } from 'react'
import { useServices } from '../../services/ServicesContext'

export function useBlockGroups() {
  const { groupRepository, rulesSync } = useServices()
  const [groups, setGroups] = useState<BlockGroup[]>([])
  const [error, setError] = useState<string | null>(null)
  const [busyGroupId, setBusyGroupId] = useState<string | null>(null)

  const reload = useCallback(async () => {
    try {
      setGroups(await groupRepository.listGroups())
      setError(null)
    } catch (failure) {
      setError(describeApiFailure(failure))
    }
  }, [groupRepository])

  useEffect(() => {
    void reload()
  }, [reload])

  const createGroup = async (input: NewBlockGroupInput) => {
    setError(null)
    const created = await groupRepository.createGroup(input)
    setGroups((previous) => [...previous, created])
    await rulesSync.sync().catch(() => undefined)
  }

  const updateGroup = async (groupId: string, input: UpdateBlockGroupInput) => {
    setError(null)
    setBusyGroupId(groupId)
    try {
      const updated = await groupRepository.updateGroup(groupId, input)
      setGroups((previous) => previous.map((entry) => (entry.id === updated.id ? updated : entry)))
      await rulesSync.sync().catch(() => undefined)
    } finally {
      setBusyGroupId(null)
    }
  }

  const toggleGroup = async (group: BlockGroup) => {
    setError(null)
    setBusyGroupId(group.id)
    try {
      const updated = await groupRepository.updateGroup(group.id, { enabled: !group.enabled })
      setGroups((previous) => previous.map((entry) => (entry.id === updated.id ? updated : entry)))
      await rulesSync.sync().catch(() => undefined)
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setBusyGroupId(null)
    }
  }

  const deleteGroup = async (groupId: string) => {
    setError(null)
    setBusyGroupId(groupId)
    try {
      await groupRepository.deleteGroup(groupId)
      setGroups((previous) => previous.filter((entry) => entry.id !== groupId))
      await rulesSync.sync().catch(() => undefined)
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setBusyGroupId(null)
    }
  }

  return { groups, error, busyGroupId, createGroup, updateGroup, toggleGroup, deleteGroup }
}
