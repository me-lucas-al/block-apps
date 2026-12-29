import { useEffect, useRef } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { UserDialogs } from '../components/users/UserDialogs'
import { UserListSkeleton } from '../components/users/UserListSkeleton'
import { UserSearch } from '../components/users/UserSearch'
import { useUserEditing } from '../hooks/useUserEditing'
import { useUsers } from '../hooks/useUsers'

type UsersScreenProps = {
  currentUserId: string
}

export function UsersScreen({ currentUserId }: UsersScreenProps) {
  const { users, loading, loadError, retrying, retryLoadingUsers, ...userChanges } = useUsers()
  const userEditing = useUserEditing(userChanges)
  const { confirmation, showDialog } = userEditing
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const focusWasLost = document.activeElement === document.body
    if (confirmation && focusWasLost) headingRef.current?.focus()
  }, [confirmation])

  return (
    <section className="stack">
      <header className="row row--between">
        <h1 ref={headingRef} tabIndex={-1}>Usuários</h1>
        <button type="button" className="button" onClick={() => showDialog({ kind: 'create' })}>Novo usuário</button>
      </header>
      <div className="live-region" role="status">
        {confirmation && <p className="notice notice--success">{confirmation}</p>}
      </div>
      <ErrorNotice message={loadError} />
      {loadError && !loading && (
        <div>
          <button type="button" className="button button--quiet" aria-busy={retrying} onClick={() => void retryLoadingUsers()}>
            {retrying ? 'Tentando…' : 'Tentar de novo'}
          </button>
        </div>
      )}
      {loading && <UserListSkeleton />}
      {!loading && !loadError && users.length === 0 && (
        <div className="empty">
          <strong>Nenhum usuário cadastrado</strong>
          <span>Convide a primeira pessoa em “Novo usuário”.</span>
        </div>
      )}
      {!loading && users.length > 0 && (
        <UserSearch
          users={users}
          currentUserId={currentUserId}
          onEdit={(user) => showDialog({ kind: 'edit', user })}
          onAskRemoval={(user) => showDialog({ kind: 'remove', user })}
        />
      )}
      <UserDialogs {...userEditing} />
    </section>
  )
}
