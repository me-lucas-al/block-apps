import { describeApiFailure } from '@block-apps/api'
import {
  normalizeSiteTarget,
  type BlockGroup,
  type BlockGroupItem,
  type NewBlockGroupInput,
} from '@block-apps/core'
import { useState } from 'react'

type UseAddGroupFormOptions = {
  initialGroup?: BlockGroup
  onSubmit: (input: NewBlockGroupInput) => Promise<void>
  onCancel: () => void
}

function extractTargets(group: BlockGroup | undefined, targetType: BlockGroupItem['targetType']): string[] {
  if (!group) return []
  return group.items.filter((item) => item.targetType === targetType).map((item) => item.target)
}

export function useAddGroupForm({ initialGroup, onSubmit, onCancel }: UseAddGroupFormOptions) {
  const [name, setName] = useState(initialGroup?.name ?? '')
  const [query, setQuery] = useState('')
  const [selectedPackages, setSelectedPackages] = useState<string[]>(() =>
    extractTargets(initialGroup, 'app'),
  )
  const [siteInput, setSiteInput] = useState('')
  const [sites, setSites] = useState<string[]>(() => extractTargets(initialGroup, 'site'))
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const togglePackage = (packageName: string) => {
    setSelectedPackages((prev) =>
      prev.includes(packageName) ? prev.filter((item) => item !== packageName) : [...prev, packageName],
    )
  }

  const addSite = () => {
    const normalized = normalizeSiteTarget(siteInput)
    if (!normalized) {
      setError('Digite um site válido, como instagram.com.')
      return
    }
    setError(null)
    if (!sites.includes(normalized)) setSites((prev) => [...prev, normalized])
    setSiteInput('')
  }

  const removeSite = (site: string) => setSites((prev) => prev.filter((item) => item !== site))

  const save = async () => {
    if (submitting) return
    if (!name.trim()) {
      setError('Dê um nome para o grupo.')
      return
    }
    const items: BlockGroupItem[] = [
      ...selectedPackages.map((target) => ({ targetType: 'app' as const, target })),
      ...sites.map((target) => ({ targetType: 'site' as const, target })),
    ]
    if (items.length === 0) {
      setError('Escolha pelo menos um app ou site.')
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      await onSubmit({ name: name.trim(), enabled: initialGroup?.enabled ?? true, items })
      onCancel()
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return {
    name,
    setName,
    query,
    setQuery,
    selectedPackages,
    togglePackage,
    siteInput,
    setSiteInput,
    sites,
    addSite,
    removeSite,
    error,
    submitting,
    save,
  }
}
