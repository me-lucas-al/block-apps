import { useState } from 'react'
import type { AdminUser } from '../ports/userTypes'
import { toCreateInput, toUpdateInput } from '../users/userForm'
import type { UserFormState } from '../users/userForm'
import type { useUsers } from './useUsers'

export type OpenUserDialog =
  | { readonly kind: 'create' }
  | { readonly kind: 'edit'; readonly user: AdminUser }
  | { readonly kind: 'remove'; readonly user: AdminUser }

type UserChanges = Pick<ReturnType<typeof useUsers>, 'create' | 'update' | 'remove'>

export function useUserEditing({ create, update, remove }: UserChanges) {
  const [openDialog, setOpenDialog] = useState<OpenUserDialog | null>(null)
  const [confirmation, setConfirmation] = useState<string | null>(null)

  const showDialog = (dialog: OpenUserDialog) => {
    setConfirmation(null)
    setOpenDialog(dialog)
  }

  const closeDialogWithConfirmation = (message: string) => {
    setOpenDialog(null)
    setConfirmation(message)
  }

  const inviteUser = async (form: UserFormState) => {
    const newUser = toCreateInput(form)
    await create(newUser)
    closeDialogWithConfirmation(`Convite enviado para ${newUser.email}.`)
  }

  const saveEditedUser = async (user: AdminUser, form: UserFormState) => {
    await update(user.id, toUpdateInput(form, user))
    closeDialogWithConfirmation(`Alterações de ${user.email} salvas.`)
  }

  const removeUser = async (user: AdminUser) => {
    await remove(user.id)
    closeDialogWithConfirmation(`Usuário ${user.email} excluído.`)
  }

  const dismissDialog = () => setOpenDialog(null)

  return { openDialog, confirmation, showDialog, dismissDialog, inviteUser, saveEditedUser, removeUser }
}
