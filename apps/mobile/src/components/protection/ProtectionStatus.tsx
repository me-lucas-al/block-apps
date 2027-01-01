import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { isDisclosedCheck } from '../../disclosure/isDisclosedCheck'
import { describeAppFailure } from '../../errors/describeAppFailure'
import { useProtectionStatus } from '../../hooks/device/useProtectionStatus'
import type { ProtectionCheck } from '../../ports/protection/ProtectionPort'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useTextStyles } from '../../theme/useTextStyles'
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
  const allChecks = useProtectionStatus()
  const checks = selectChecksForScope(allChecks, scope)
  const openDisclosure = useOpenDisclosure()
  const textStyles = useTextStyles()
  const dividerStyles = useDividerStyles()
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
    <View style={styles.section}>
      {scope === 'required' && <Text style={textStyles.sectionTitle}>Permissões</Text>}
      <View>
        {checks.map((check, index) => (
          <View key={check.id} style={index < checks.length - 1 ? dividerStyles.item : undefined}>
            <ProtectionRow
              id={check.id}
              title={check.title}
              description={check.description}
              active={check.active}
              actionLabel={check.actionLabel}
              onAction={() => void performCheckAction(check)}
            />
          </View>
        ))}
      </View>
      <Notice tone="danger" message={actionFailure} />
    </View>
  )
}

const styles = StyleSheet.create({
  section: { gap: 8, marginTop: 4 },
})

const useDividerStyles = createThemedStyles((colors) => ({
  item: { borderBottomWidth: 1, borderBottomColor: colors.line },
}))
