import { useState } from 'react'
import { NewGroupForm } from './NewGroupForm'
import { useBlockGroups } from './useBlockGroups'

export function BlockGroupsSection() {
  const { groups, loading, error, createGroup, toggleGroup, removeGroup } = useBlockGroups()
  const [creating, setCreating] = useState(false)

  return (
    <section className="card stack">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <h2>Grupos de bloqueio</h2>
        {!creating && (
          <button type="button" className="button button--quiet" onClick={() => setCreating(true)}>
            Novo grupo
          </button>
        )}
      </div>
      {error && <p className="notice notice--danger">{error}</p>}
      {creating && <NewGroupForm onCreate={createGroup} onCancel={() => setCreating(false)} />}
      {!loading && groups.length === 0 && !creating && (
        <p className="muted">Nenhum grupo criado. Agrupe apps e sites para ligar ou desligar na hora.</p>
      )}
      {groups.map((group) => (
        <div key={group.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', paddingTop: '12px', borderTop: '1px solid var(--color-line)' }}>
          <div>
            <strong>{group.name}</strong>
            <p className="muted">
              {group.items.length === 0 ? 'Sem itens' : group.items.map((item) => item.target).join(', ')}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              type="button"
              className={group.enabled ? 'button' : 'button button--quiet'}
              onClick={() => void toggleGroup(group)}
            >
              {group.enabled ? 'Ativado' : 'Desativado'}
            </button>
            <button
              type="button"
              className="button button--danger-text"
              onClick={() => void removeGroup(group.id)}
            >
              Excluir
            </button>
          </div>
        </div>
      ))}
    </section>
  )
}
