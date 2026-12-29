type BackToLoginButtonProps = {
  readonly onReturnToLogin: () => void
}

export function BackToLoginButton({ onReturnToLogin }: BackToLoginButtonProps) {
  return (
    <button type="button" className="button button--quiet" onClick={onReturnToLogin}>
      Voltar para entrar
    </button>
  )
}
