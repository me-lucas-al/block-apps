import type { RulesNotice } from '../../../hooks/rules/useRuleChanges'

type RulesNoticeBarProps = {
  readonly notice: RulesNotice | null
  readonly onDismiss: () => void
}

const NOTICE_CLASS_BY_TONE: Readonly<Record<RulesNotice['tone'], string>> = {
  success: 'notice-bar notice notice--success',
  error: 'notice-bar notice notice--danger',
}

export function RulesNoticeBar({ notice, onDismiss }: RulesNoticeBarProps) {
  return (
    <div className={notice ? NOTICE_CLASS_BY_TONE[notice.tone] : 'notice-bar'}>
      <p role="status">{notice?.tone === 'success' && notice.text}</p>
      <p role="alert">{notice?.tone === 'error' && notice.text}</p>
      {notice && (
        <button type="button" className="button button--quiet" onClick={onDismiss}>
          Fechar aviso
        </button>
      )}
    </div>
  )
}
