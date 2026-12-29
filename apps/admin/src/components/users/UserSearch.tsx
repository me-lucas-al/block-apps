import { useState } from 'react'
import type { AdminUser } from '../../ports/userTypes'
import { filterUsers } from '../../users/filterUsers'
import { TextField } from '../forms/TextField'
import { UserList } from './UserList'

type UserSearchProps = {
  users: readonly AdminUser[]
  currentUserId: string
  onEdit: (user: AdminUser) => void
  onAskRemoval: (user: AdminUser) => void
}

function describeUserCount(visibleCount: number, totalCount: number): string {
  if (visibleCount !== totalCount) return `${visibleCount} de ${totalCount} usuários`
  return totalCount === 1 ? '1 usuário' : `${totalCount} usuários`
}

export function UserSearch({ users, currentUserId, onEdit, onAskRemoval }: UserSearchProps) {
  const [searchText, setSearchText] = useState('')
  const visibleUsers = filterUsers(users, searchText)

  return (
    <>
      <div className="users__toolbar">
        <TextField label="Buscar por nome ou e-mail" type="search" value={searchText} onTextChange={setSearchText} />
        <p className="muted" role="status">{describeUserCount(visibleUsers.length, users.length)}</p>
      </div>
      {visibleUsers.length === 0 ? (
        <div className="empty">
          <strong>Nenhum usuário encontrado</strong>
          <span>Confira o nome ou o e-mail digitado.</span>
        </div>
      ) : (
        <UserList users={visibleUsers} currentUserId={currentUserId} onEdit={onEdit} onAskRemoval={onAskRemoval} />
      )}
    </>
  )
}
