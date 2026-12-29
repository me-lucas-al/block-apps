import { ReleaseDeletedAccountRulesUseCase } from '@block-apps/api'
import { ChromeDeviceIdStore } from '../adapters/chrome/storage/ChromeDeviceIdStore'
import { ChromeDynamicRulesPort } from '../adapters/chrome/browser/ChromeDynamicRulesPort'
import { ChromeOpenTabsPort } from '../adapters/chrome/browser/ChromeOpenTabsPort'
import { createIncognitoPort } from '../adapters/browser/createIncognitoPort'
import { ChromePrivateWindowsPort } from '../adapters/chrome/browser/ChromePrivateWindowsPort'
import { ChromeTabRedirectPort } from '../adapters/chrome/browser/ChromeTabRedirectPort'
import { ChromeRulesOwnerStore } from '../adapters/chrome/storage/ChromeRulesOwnerStore'
import { ChromeStorageRuleCache } from '../adapters/chrome/storage/ChromeStorageRuleCache'
import { LocalSessionGate } from '../adapters/chrome/storage/LocalSessionGate'
import { createExtensionServices } from '../adapters/createExtensionServices'
import type { BrowserTarget } from '../shared/browser/browserTarget'
import { BlockingSynchronizer } from '../blocking/BlockingSynchronizer'
import { OpenTabsBlocker } from '../blocking/OpenTabsBlocker'
import { RulesRefresher } from '../blocking/RulesRefresher'
import { AdultSiteNavigationGuard } from '../blocking/adult/AdultSiteNavigationGuard'
import { PrivateWindowsCloser } from '../blocking/private-browsing/PrivateWindowsCloser'
import { SearchNavigationGuard } from '../blocking/keywords/SearchNavigationGuard'
import { DeviceStatusReporter } from '../device/DeviceStatusReporter'

export function composeBackground(target: BrowserTarget) {
  const services = createExtensionServices()
  const ruleCache = new ChromeStorageRuleCache()
  const rulesOwnerStore = new ChromeRulesOwnerStore()
  const sessionGate = new LocalSessionGate(services.session)

  const openTabsPort = new ChromeOpenTabsPort()
  const adultSiteGuard = new AdultSiteNavigationGuard({ ruleCache, openTabs: openTabsPort })
  const privateWindowsCloser = new PrivateWindowsCloser({
    ruleCache,
    privateWindows: new ChromePrivateWindowsPort(),
  })

  const synchronizer = new BlockingSynchronizer({
    ruleCache,
    dynamicRules: new ChromeDynamicRulesPort(),
    openTabs: new OpenTabsBlocker(openTabsPort),
    privateWindows: privateWindowsCloser,
    now: () => new Date(),
  })

  const searchGuard = new SearchNavigationGuard({
    ruleCache,
    tabRedirect: new ChromeTabRedirectPort(),
    now: () => new Date(),
  })

  const refresher = new RulesRefresher({
    ruleRepository: services.ruleRepository,
    pendingRuleChanges: services.pendingRuleChanges,
    ruleCache,
    rulesOwnerStore,
    userSession: services.session,
    deletedAccountRules: new ReleaseDeletedAccountRulesUseCase({
      rulesOwnerStore,
      accountGateway: services.accountGateway,
      userSession: services.session,
      authenticator: services.authenticator,
      clearLocalRules: () => ruleCache.save([]),
    }),
    enforcer: synchronizer,
  })

  const reporter = new DeviceStatusReporter({
    deviceRepository: services.deviceRepository,
    deviceIdStore: new ChromeDeviceIdStore(),
    incognito: createIncognitoPort(target),
    sessionGate,
  })

  return {
    synchronizer,
    refresher,
    reporter,
    searchGuard,
    adultSiteGuard,
    privateWindowsCloser,
    authenticator: services.authenticator,
  }
}

export type BackgroundServices = ReturnType<typeof composeBackground>
