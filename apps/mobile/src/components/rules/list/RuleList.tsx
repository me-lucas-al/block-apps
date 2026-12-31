import type { BlockRule } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import type { ReactElement, ReactNode } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import type { BlockRulesState } from '../../../hooks/rules/useBlockRules'
import { useScreenLayout } from '../../../theme/useScreenLayout'
import { useTextStyles } from '../../../theme/useTextStyles'
import { Notice } from '../../ui/Notice'
import { EmptyRuleList } from './states/EmptyRuleList'
import { RuleListSkeleton } from './states/RuleListSkeleton'
import { RuleFailureNotice } from './states/RuleFailureNotice'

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
  header: ReactNode
  cards: ReactNode
  renderRule: (rule: BlockRule) => ReactElement
}

export function RuleList(props: RuleListProps) {
  const { ruleList, rules, syncFailure, emptyTitle, emptyHint, header, cards, renderRule } = props
  const { error, hasLoadedRules, reloadFailed, retrying, retryLoadingRules } = ruleList
  const layout = useScreenLayout()
  const textStyles = useTextStyles()
  const isWaitingForRules = !hasLoadedRules && !reloadFailed

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={[styles.content, layout.containerStyle]}
      data={rules}
      keyExtractor={(rule) => rule.id}
      renderItem={({ item: rule }) => renderRule(rule)}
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
          <Text accessibilityRole="header" style={textStyles.sectionTitle}>
            Seus bloqueios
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
  content: { gap: spacing.md, paddingVertical: spacing.xl },
  header: { gap: spacing.xl },
})
