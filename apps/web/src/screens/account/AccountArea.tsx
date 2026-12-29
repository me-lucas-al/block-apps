import { useState } from 'react'
import { readAccountConfig } from '../../adapters/readAccountConfig'
import type { AccountRouteName } from '../../routing/routes'
import { createServices, type Services } from '../../services/createServices'
import { ServicesProvider } from '../../services/ServicesContext'
import { AccountRoutes } from './AccountRoutes'
import { AccountUnavailableScreen } from './AccountUnavailableScreen'

function createConfiguredServices(): Services | null {
  const accountConfig = readAccountConfig()
  return accountConfig ? createServices(accountConfig) : null
}

type AccountAreaProps = {
  readonly routeName: AccountRouteName
}

export function AccountArea({ routeName }: AccountAreaProps) {
  const [services] = useState(createConfiguredServices)

  if (!services) return <AccountUnavailableScreen />
  return (
    <ServicesProvider services={services}>
      <AccountRoutes routeName={routeName} />
    </ServicesProvider>
  )
}
