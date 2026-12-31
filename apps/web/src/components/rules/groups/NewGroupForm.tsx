import { describeApiFailure } from '@block-apps/api'
import type { BlockGroup, BlockGroupItem, GroupItemTargetType, NewBlockGroupInput } from '@block-apps/core'
import { type FormEvent, useState } from 'react'

type NewGroupFormProps = {
  readonly initialGroup?: BlockGroup
  readonly onSubmit: (input: NewBlockGroupInput) => Promise<void>
  readonly onCancel: () => void
}

export function NewGroupForm({ initialGroup, onSubmit, onCancel }: NewGroupFormProps) {
  const [name, setName] = useState(initialGroup?.name ?? '')
  const [itemType, setItemType] = useState<GroupItemTargetType>('site')
  const [targetInput, setTargetInput] = useState('')
  const [items, setItems] = useState<BlockGroupItem[]>(() => [...(initialGroup?.items ?? [])])
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialGroup)

  const addItem = () => {
    const clean = targetInput.trim()
    if (!clean) return
    setItems((previous) => [...previous, { targetType: itemType, target: clean }])
    setTargetInput('')
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (saving || !name.trim()) return
    setError(null)
    setSaving(true)
    try {
      const pending = targetInput.trim() ? [...items, { targetType: itemType, target: targetInput.trim() }] : items
      await onSubmit({ name: name.trim(), enabled: initialGroup?.enabled ?? true, items: pending })
      onCancel()
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="stack" onSubmit={(event) => void handleSubmit(event)}>
      <label className="field">
        <span>Nome do grupo</span>
        <input id="group-name" name="groupName" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Redes sociais" required />
      </label>
      <div className="field">
        <span>Adicionar item</span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <select id="group-item-type" name="groupItemType" className="input" value={itemType} onChange={(e) => setItemType(e.target.value as GroupItemTargetType)}>
            <option value="site">Site</option>
            <option value="app">App (pacote)</option>
            <option value="keyword">Palavra</option>
          </select>
          <input id="group-item-target" name="groupItemTarget" className="input" value={targetInput} onChange={(e) => setTargetInput(e.target.value)} placeholder="instagram.com ou pacote" />
          <button type="button" className="button button--quiet" onClick={addItem}>Adicionar</button>
        </div>
      </div>
      {items.length > 0 && (
        <ul className="stack">
          {items.map((item, index) => (
            <li key={`${item.targetType}-${item.target}-${index}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>{`${item.targetType}: ${item.target}`}</span>
              <button type="button" className="button button--danger-text" onClick={() => setItems((prev) => prev.filter((_, i) => i !== index))}>Remover</button>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="notice notice--danger">{error}</p>}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button type="submit" className="button" disabled={saving}>
          {saving ? 'Salvando…' : isEditing ? 'Salvar grupo' : 'Criar grupo'}
        </button>
        <button type="button" className="button button--quiet" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  )
}
