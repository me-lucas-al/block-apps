import { BackToLoginButton } from '../../../components/forms/BackToLoginButton'
import { useSignUpCodeResend } from '../../../hooks/useSignUpCodeResend'

type ConfirmSignUpActionsProps = {
  readonly email: string
  readonly onReturnToLogin: () => void
}

export function ConfirmSignUpActions({ email, onReturnToLogin }: ConfirmSignUpActionsProps) {
  const { resending, resendNotice, resendSignUpCode } = useSignUpCodeResend(email)

  return (
    <>
      <div role="status" className="live-region">
        {resendNotice && <p className="notice">{resendNotice}</p>}
      </div>
      <div className="access__links row">
        <button
          type="button"
          className="button button--text"
          aria-disabled={resending}
          onClick={() => void resendSignUpCode()}
        >
          Enviar outro código
        </button>
        <BackToLoginButton onReturnToLogin={onReturnToLogin} />
      </div>
    </>
  )
}
