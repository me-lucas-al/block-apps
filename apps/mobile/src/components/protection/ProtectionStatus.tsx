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

export function ProtectionStatus() {
  const checks = useProtectionStatus()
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

  if (checks.every((check) => check.active)) return null

  return (
    <View style={cardStyles.card}>
      {checks.map((check) => (
        <ProtectionRow
          key={check.id}
          title={check.title}
          description={check.description}
          active={check.active}
          actionLabel={check.actionLabel}
          onAction={() => void performCheckAction(check)}
        />
      ))}
      <Notice tone="danger" message={actionFailure} />
    </View>
  )
}
