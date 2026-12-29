import { useSignUpCodeResend } from '../../../hooks/useSignUpCodeResend'

type ResendCodeButtonProps = {
  readonly email: string
}

export function ResendCodeButton({ email }: ResendCodeButtonProps) {
  const { resending, resendNotice, resendSignUpCode } = useSignUpCodeResend(email)

  return (
    <>
      <button
        type="button"
        className="button button-quiet"
        aria-disabled={resending}
        onClick={() => void resendSignUpCode()}
      >
        Enviar outro código
      </button>
      <div role="status">{resendNotice && <p>{resendNotice}</p>}</div>
    </>
  )
}
