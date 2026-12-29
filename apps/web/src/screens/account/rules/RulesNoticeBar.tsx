import type { RulesNotice } from '../../../hooks/rules/useRuleChanges'

type RulesNoticeBarProps = {
  readonly notice: RulesNotice | null
  readonly onDismiss: () => void
}

export function RulesNoticeBar({ notice, onDismiss }: RulesNoticeBarProps) {
  return (
    <div className="notice-bar" data-visible={notice ? '' : undefined}>
      <p role="status" className="form-success">
        {notice?.tone === 'success' && notice.text}
      </p>
      <p role="alert" className="form-error">
        {notice?.tone === 'error' && notice.text}
      </p>
      {notice && (
        <button type="button" className="button button-quiet" onClick={onDismiss}>
          Fechar aviso
        </button>
      )}
    </div>
  )
}
