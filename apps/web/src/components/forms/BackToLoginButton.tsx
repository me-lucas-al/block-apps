type BackToLoginButtonProps = {
  readonly onReturnToLogin: () => void
}

export function BackToLoginButton({ onReturnToLogin }: BackToLoginButtonProps) {
  return (
    <button type="button" className="button button--text" onClick={onReturnToLogin}>
      Voltar para entrar
    </button>
  )
}
