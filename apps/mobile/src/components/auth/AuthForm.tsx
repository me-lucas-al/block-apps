import { spacing } from '@block-apps/design'
import type { ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useTextStyles } from '../../theme/useTextStyles'
import { FormScreen } from '../layout/FormScreen'
import { BrandMark } from '../ui/BrandMark'
import { Button } from '../ui/button/Button'
import { Notice } from '../ui/Notice'

type AuthFormProps = {
  readonly title: string
  readonly explanation?: string
  readonly submitLabel: string
  readonly submittingLabel: string
  readonly submitting: boolean
  readonly error: string | null
  readonly onSubmit: () => void
  readonly onBack?: () => void
  readonly children: ReactNode
  readonly secondaryActions?: ReactNode
}

export function AuthForm(props: AuthFormProps) {
  const { title, explanation, submitting, error, onSubmit, onBack, children, secondaryActions } = props
  const textStyles = useTextStyles()

  return (
    <FormScreen title={title} headerIcon={<BrandMark size={52} />} centered onBack={onBack}>
      {explanation && <Text style={textStyles.muted}>{explanation}</Text>}
      {children}
      <Notice tone="danger" message={error} />
      <View style={styles.actions}>
        <Button
          label={submitting ? props.submittingLabel : props.submitLabel}
          busy={submitting}
          onPress={onSubmit}
        />
        {secondaryActions}
        {onBack && <Button label="Voltar" variant="secondary" disabled={submitting} onPress={onBack} />}
      </View>
    </FormScreen>
  )
}

const styles = StyleSheet.create({
  actions: { gap: spacing.md, marginTop: spacing.xs },
})
