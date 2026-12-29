import type { UserRole } from '../../ports/userTypes'
import type { UserFormState } from '../../users/userForm'
import { TextField } from '../forms/TextField'

type UserFormFieldsProps = {
  mode: 'create' | 'edit'
  form: UserFormState
  onFormChange: (form: UserFormState) => void
}

export function UserFormFields({ mode, form, onFormChange }: UserFormFieldsProps) {
  const changeFormField = <Key extends keyof UserFormState>(key: Key, fieldContent: UserFormState[Key]) =>
    onFormChange({ ...form, [key]: fieldContent })

  return (
    <>
      <TextField
        label="E-mail"
        type="email"
        required
        disabled={mode === 'edit'}
        value={form.email}
        onTextChange={(email) => changeFormField('email', email)}
      />
      <TextField
        label="Nome (opcional)"
        maxLength={80}
        value={form.displayName}
        onTextChange={(displayName) => changeFormField('displayName', displayName)}
      />
      <label className="field">
        <span className="field__label">Papel</span>
        <select className="input" value={form.role} onChange={(event) => changeFormField('role', event.target.value as UserRole)}>
          <option value="user">Usuário comum</option>
          <option value="admin">Administrador</option>
        </select>
      </label>
      <TextField
        label="Espera para remover bloqueios (horas)"
        hint="De 0 a 168. Com 0, a remoção vale na hora."
        type="number"
        inputMode="numeric"
        min={0}
        max={168}
        required
        value={form.cooldownHours}
        onTextChange={(cooldownHours) => changeFormField('cooldownHours', cooldownHours)}
      />
      {mode === 'edit' && (
        <label className="check">
          <input
            type="checkbox"
            checked={form.mustChangePassword}
            onChange={(event) => changeFormField('mustChangePassword', event.target.checked)}
          />
          Forçar redefinição de senha no próximo acesso
        </label>
      )}
    </>
  )
}
