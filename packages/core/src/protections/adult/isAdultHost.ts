import { ADULT_HOST_FRAGMENTS, ADULT_HOSTS, ADULT_TOP_LEVEL_DOMAINS } from './adultHosts'

function isListedHostOrSubdomain(host: string): boolean {
  return ADULT_HOSTS.some((adultHost) => host === adultHost || host.endsWith(`.${adultHost}`))
}

function hasAdultTopLevelDomain(host: string): boolean {
  return ADULT_TOP_LEVEL_DOMAINS.some((topLevelDomain) => host.endsWith(`.${topLevelDomain}`))
}

function hasAdultFragment(host: string): boolean {
  return ADULT_HOST_FRAGMENTS.some((fragment) => host.includes(fragment))
}

export function isAdultHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, '')
  return isListedHostOrSubdomain(host) || hasAdultTopLevelDomain(host) || hasAdultFragment(host)
}
