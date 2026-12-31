import { useState } from 'react'
import { View } from 'react-native'
import { isDisclosedCheck } from '../../disclosure/isDisclosedCheck'
import { describeAppFailure } from '../../errors/describeAppFailure'
import type { ProtectionCheck } from '../../ports/protection/ProtectionPort'
import { useProtectionStatus } from '../../hooks/device/useProtectionStatus'
import { useCardStyles } from '../../theme/useCardStyles'
import { useOpenDisclosure } from '../disclosure/OpenDisclosureContext'
import { Notice } from '../ui/Notice'
import { ProtectionRow } from './ProtectionRow'

type ProtectionStatusProps = {
  scope?: 'required' | 'optional'
}

function selectChecksForScope(
  checks: readonly ProtectionCheck[],
  scope: 'required' | 'optional',
): readonly ProtectionCheck[] {
  if (scope === 'optional') return checks.filter((check) => check.optional === true)
  return checks.filter((check) => !check.optional && !check.active)
}

export function ProtectionStatus({ scope = 'required' }: ProtectionStatusProps) {
  const checks = selectChecksForScope(useProtectionStatus(), scope)
  const openDisclosure = useOpenDisclosure()
  const cardStyles = useCardStyles()
  const [actionFailure, setActionFailure] = useState<string | null>(null)

  const performCheckAction = async (check: ProtectionCheck) => {
    setActionFailure(null)
    if (isDisclosedCheck(check)) {
      openDisclosure(check)
      return
    }
    try {
      await check.performAction()
    } catch (failure: unknown) {
      setActionFailure(describeAppFailure(failure))
    }
  }

  if (checks.length === 0) return null

  return (
    <View style={cardStyles.card}>
      {checks.map((check, index) => (
        <View key={check.id} style={index > 0 ? cardStyles.divider : undefined}>
          <ProtectionRow
            title={check.title}
            description={check.description}
            active={check.active}
            actionLabel={check.actionLabel}
            onAction={() => void performCheckAction(check)}
          />
        </View>
      ))}
      <Notice tone="danger" message={actionFailure} />
    </View>
  )
}
