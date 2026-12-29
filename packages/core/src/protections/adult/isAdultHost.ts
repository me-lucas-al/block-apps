import {
  ADULT_HOST_FRAGMENTS,
  ADULT_HOSTS,
  ADULT_TOP_LEVEL_DOMAINS,
  ORDINARY_WORDS_WITH_ADULT_FRAGMENTS,
} from './adultHosts'

function isListedHostOrSubdomain(host: string): boolean {
  return ADULT_HOSTS.some((adultHost) => host === adultHost || host.endsWith(`.${adultHost}`))
}

function hasAdultTopLevelDomain(host: string): boolean {
  return ADULT_TOP_LEVEL_DOMAINS.some((topLevelDomain) => host.endsWith(`.${topLevelDomain}`))
}

function isAdultWord(word: string): boolean {
  if (ORDINARY_WORDS_WITH_ADULT_FRAGMENTS.includes(word)) return false
  return ADULT_HOST_FRAGMENTS.some((fragment) => word.includes(fragment))
}

function hasAdultFragment(host: string): boolean {
  return host.split(/[.-]/).some(isAdultWord)
}

export function isAdultHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '')
  return isListedHostOrSubdomain(host) || hasAdultTopLevelDomain(host) || hasAdultFragment(host)
}
