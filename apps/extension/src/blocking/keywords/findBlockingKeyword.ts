import {
  ADULT_CONTENT_TARGET,
  ADULT_SEARCH_KEYWORDS,
  type BlockRule,
  extractSearchQuery,
  findBlockedKeyword,
  isBlockedNow,
  isProtectionOn,
} from '@block-apps/core'

function listActiveKeywords(rules: readonly BlockRule[], now: Date): string[] {
  const chosenKeywords = rules
    .filter((rule) => rule.targetType === 'keyword' && isBlockedNow(rule, now))
    .map((rule) => rule.target)
  if (!isProtectionOn(ADULT_CONTENT_TARGET, rules)) return chosenKeywords
  return [...chosenKeywords, ...ADULT_SEARCH_KEYWORDS]
}

export function findBlockingKeyword(
  navigatedUrl: string,
  rules: readonly BlockRule[],
  now: Date,
): string | null {
  const searchQuery = extractSearchQuery(navigatedUrl)
  if (!searchQuery) return null

  return findBlockedKeyword(searchQuery, listActiveKeywords(rules, now))
}
