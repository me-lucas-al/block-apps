import type { BlockRule } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import type { ReactElement, ReactNode } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import type { BlockRulesState } from '../../../hooks/rules/useBlockRules'
import { useScreenLayout } from '../../../theme/useScreenLayout'
import { useTextStyles } from '../../../theme/useTextStyles'
import { Notice } from '../../ui/Notice'
import { EmptyRuleList } from './states/EmptyRuleList'
import { RuleFailureNotice } from './states/RuleFailureNotice'
import { RuleListSkeleton } from './states/RuleListSkeleton'

const NOT_LOADED_TITLE = 'Não foi possível carregar seus bloqueios'
const NOT_LOADED_HINT = 'As regras que já estão neste aparelho continuam valendo.'

type RuleListProps = {
  ruleList: Pick<
    BlockRulesState,
    'error' | 'hasLoadedRules' | 'reloadFailed' | 'retrying' | 'retryLoadingRules'
  >
  rules: readonly BlockRule[]
  syncFailure: string | null
  emptyTitle: string
  emptyHint: string
  sectionTitle?: string
  itemGap?: number
  header: ReactNode
  cards: ReactNode
  renderRule: (rule: BlockRule, index: number) => ReactElement
}

export function RuleList(props: RuleListProps) {
  const {
    ruleList,
    rules,
    syncFailure,
    emptyTitle,
    emptyHint,
    sectionTitle = 'Seus bloqueios',
    itemGap = spacing.md,
    header,
    cards,
    renderRule,
  } = props
  const { error, hasLoadedRules, reloadFailed, retrying, retryLoadingRules } = ruleList
  const layout = useScreenLayout()
  const textStyles = useTextStyles()
  const isWaitingForRules = !hasLoadedRules && !reloadFailed

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={[styles.content, { gap: itemGap }, layout.containerStyle]}
      data={rules}
      keyExtractor={(rule) => rule.id}
      renderItem={({ item: rule, index }) => renderRule(rule, index)}
      ListHeaderComponent={
        <View style={styles.header}>
          {header}
          {syncFailure !== error && <Notice tone="danger" message={syncFailure} />}
          <RuleFailureNotice
            message={error}
            canRetry={reloadFailed}
            retrying={retrying}
            onRetry={() => void retryLoadingRules()}
          />
          {cards}
          <Text accessibilityRole="header" style={[textStyles.sectionTitle, styles.sectionHeading]}>
            {sectionTitle}
          </Text>
        </View>
      }
      ListEmptyComponent={
        isWaitingForRules ? (
          <RuleListSkeleton />
        ) : (
          <EmptyRuleList
            title={hasLoadedRules ? emptyTitle : NOT_LOADED_TITLE}
            hint={hasLoadedRules ? emptyHint : NOT_LOADED_HINT}
          />
        )
      }
    />
  )
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  content: { paddingVertical: spacing.xl },
  header: { gap: spacing.lg, paddingBottom: spacing.md },
  sectionHeading: { marginTop: spacing.xs },
})
