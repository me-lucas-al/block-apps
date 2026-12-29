import {
  BROWSER_PROTECTION_TEXTS,
  type BrowserProtectionTarget,
  buildProtectionRule,
} from '@block-apps/core'
import { useRef, useState } from 'react'
import type { RuleChanges } from '../../../hooks/rules/useRuleChanges'
import { useBusyAction } from '../../../hooks/interaction/useBusyAction'
import { describePendingRequest } from '../../../rules/changes/describePendingRequest'
import type { ProtectionOverview } from '../../../rules/overview/readProtectionOverview'
import { ConfirmRemovalDialog } from '../list/ConfirmRemovalDialog'
import { ProtectionAction } from './ProtectionAction'

type ProtectionRowProps = {
  readonly target: BrowserProtectionTarget
  readonly protection: ProtectionOverview
  readonly now: Date
  readonly ruleChanges: RuleChanges
}

export function ProtectionRow({ target, protection, now, ruleChanges }: ProtectionRowProps) {
  const { title, description } = BROWSER_PROTECTION_TEXTS[target]
  const { rule, removal } = protection
  const [confirmingTurnOff, setConfirmingTurnOff] = useState(false)
  const { busy, startUnlessBusy } = useBusyAction()
  const titleRef = useRef<HTMLHeadingElement>(null)

  const changeProtectionThenFocusTitle = (changeProtection: () => Promise<void>) =>
    void startUnlessBusy(async () => {
      await changeProtection()
      titleRef.current?.focus()
    })

  return (
    <li className="rule" aria-busy={busy}>
      <h3 ref={titleRef} tabIndex={-1} className="rule__name">
        {title}{' '}
        <span className={rule ? 'badge badge--primary' : 'badge'}>{rule ? 'Ligada' : 'Desligada'}</span>
      </h3>
      <div className="rule__details">
        <p className="muted">{description}</p>
        {removal && <p className="notice notice--warning">{describePendingRequest(removal, now)}</p>}
      </div>
      <ProtectionAction
        title={title}
        turnedOn={rule !== undefined}
        turningOff={removal !== undefined}
        busy={busy}
        onTurnOn={() =>
          changeProtectionThenFocusTitle(() => ruleChanges.turnOnProtection(buildProtectionRule(target)))
        }
        onAskTurnOff={() => !busy && setConfirmingTurnOff(true)}
        onCancelTurnOff={() =>
          rule && changeProtectionThenFocusTitle(() => ruleChanges.cancelRequest(rule))
        }
      />
      {confirmingTurnOff && rule && (
        <ConfirmRemovalDialog
          question={`Desligar “${title}”?`}
          confirmLabel="Pedir para desligar"
          onConfirm={() => changeProtectionThenFocusTitle(() => ruleChanges.requestRemoval(rule))}
          onClose={() => setConfirmingTurnOff(false)}
        />
      )}
    </li>
  )
}
