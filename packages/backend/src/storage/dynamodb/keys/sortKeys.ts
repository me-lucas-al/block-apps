export const RULE_SORT_PREFIX = 'RULE#'
export const GROUP_SORT_PREFIX = 'GROUP#'
export const CHANGE_SORT_PREFIX = 'CHANGE#'
export const DEVICE_SORT_PREFIX = 'DEVICE#'
export const SETTINGS_SORT_KEY = 'SETTINGS'
export const RULE_PROTECTION_SORT_KEY = 'RULE_PROTECTION'
export const DNS_SORT_KEY = 'DNS'
export const DNS_TOKEN_SORT_KEY = 'DNSTOKEN'

export function ruleSortKey(ruleId: string): string {
  return `${RULE_SORT_PREFIX}${ruleId}`
}

export function groupSortKey(groupId: string): string {
  return `${GROUP_SORT_PREFIX}${groupId}`
}

export function changeSortKey(ruleId: string): string {
  return `${CHANGE_SORT_PREFIX}${ruleId}`
}

export function deviceSortKey(deviceId: string): string {
  return `${DEVICE_SORT_PREFIX}${deviceId}`
}
