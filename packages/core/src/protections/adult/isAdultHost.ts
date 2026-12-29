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

function removeOrdinaryWords(host: string): string {
  return ORDINARY_WORDS_WITH_ADULT_FRAGMENTS.reduce(
    (remainingHost, ordinaryWord) => remainingHost.replaceAll(ordinaryWord, ' '),
    host,
  )
}

function hasAdultFragment(host: string): boolean {
  const suspiciousText = removeOrdinaryWords(host)
  return ADULT_HOST_FRAGMENTS.some((fragment) => suspiciousText.includes(fragment))
}

export function isAdultHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '')
  return isListedHostOrSubdomain(host) || hasAdultTopLevelDomain(host) || hasAdultFragment(host)
}
