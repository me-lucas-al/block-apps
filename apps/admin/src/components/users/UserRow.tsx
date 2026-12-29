import type { AdminUser } from '../../ports/userTypes'
import { formatCreationDate } from '../../users/formatCreationDate'

type UserRowProps = {
  user: AdminUser
  isSelf: boolean
  onEdit: (user: AdminUser) => void
  onAskRemoval: (user: AdminUser) => void
}

export function UserRow({ user, isSelf, onEdit, onAskRemoval }: UserRowProps) {
  return (
    <li className="user-row">
      <div className="user-row__identity">
        <div className="user-row__name">
          <strong>{user.displayName ?? 'Sem nome'}</strong>
          {isSelf && <span className="badge">Você</span>}
          {user.role === 'admin' && <span className="badge badge--primary">Administrador</span>}
          {user.mustChangePassword && <span className="badge badge--opening">Troca de senha pendente</span>}
        </div>
        <p className="user-row__email muted">{user.email}</p>
      </div>
      <dl className="user-row__facts">
        <div className="user-row__fact">
          <dt>Espera</dt>
          <dd>{user.cooldownHours} h</dd>
        </div>
        <div className="user-row__fact">
          <dt>Criado em</dt>
          <dd>{formatCreationDate(user.createdAt)}</dd>
        </div>
      </dl>
      <div className="user-row__actions">
        <button type="button" className="button button--text" aria-label={`Editar ${user.email}`} onClick={() => onEdit(user)}>
          Editar
        </button>
        {!isSelf && (
          <button type="button" className="button button--danger-text" aria-label={`Excluir ${user.email}`} onClick={() => onAskRemoval(user)}>
            Excluir
          </button>
        )}
      </div>
    </li>
  )
}
