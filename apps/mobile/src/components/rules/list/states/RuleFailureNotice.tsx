import { Button } from '../../../ui/button/Button'
import { Notice } from '../../../ui/Notice'

type RuleFailureNoticeProps = {
  message: string | null
  canRetry: boolean
  retrying: boolean
  onRetry: () => void
}

export function RuleFailureNotice({ message, canRetry, retrying, onRetry }: RuleFailureNoticeProps) {
  return (
    <Notice tone="danger" message={message}>
      {canRetry && (
        <Button
          label={retrying ? 'Tentando…' : 'Tentar de novo'}
          variant="secondary"
          busy={retrying}
          onPress={onRetry}
        />
      )}
    </Notice>
  )
}
