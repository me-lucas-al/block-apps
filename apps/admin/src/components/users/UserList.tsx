import type { AdminUser } from '../../ports/userTypes'
import { UserRow } from './UserRow'

type UserListProps = {
  users: readonly AdminUser[]
  currentUserId: string
  onEdit: (user: AdminUser) => void
  onAskRemoval: (user: AdminUser) => void
}

export function UserList({ users, currentUserId, onEdit, onAskRemoval }: UserListProps) {
  return (
    <ul className="users__list" aria-label="Usuários">
      {users.map((user) => (
        <UserRow
          key={user.id}
          user={user}
          isSelf={user.id === currentUserId}
          onEdit={onEdit}
          onAskRemoval={onAskRemoval}
        />
      ))}
    </ul>
  )
}
