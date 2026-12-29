import type { useUserEditing } from '../../hooks/useUserEditing'
import { EMPTY_USER_FORM, formFromUser } from '../../users/userForm'
import { RemoveUserDialog } from './RemoveUserDialog'
import { UserFormDialog } from './UserFormDialog'

type UserDialogsProps = Pick<
  ReturnType<typeof useUserEditing>,
  'openDialog' | 'dismissDialog' | 'inviteUser' | 'saveEditedUser' | 'removeUser'
>

export function UserDialogs(props: UserDialogsProps) {
  const { openDialog, dismissDialog, inviteUser, saveEditedUser, removeUser } = props
  if (!openDialog) return null

  if (openDialog.kind === 'create') {
    return <UserFormDialog mode="create" initial={EMPTY_USER_FORM} onSave={inviteUser} onDismiss={dismissDialog} />
  }
  if (openDialog.kind === 'remove') {
    return <RemoveUserDialog user={openDialog.user} onConfirmRemoval={removeUser} onDismiss={dismissDialog} />
  }
  return (
    <UserFormDialog
      mode="edit"
      initial={formFromUser(openDialog.user)}
      onSave={(form) => saveEditedUser(openDialog.user, form)}
      onDismiss={dismissDialog}
    />
  )
}
