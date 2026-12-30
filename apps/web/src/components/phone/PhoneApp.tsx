import { ClosedLockIcon } from '../lock/ClosedLockIcon'
import type { ExampleApp } from './exampleApps'

type PhoneAppProps = {
  readonly app: ExampleApp
}

export function PhoneApp({ app }: PhoneAppProps) {
  return (
    <div className="phone-app" data-open={app.closingHour ? '' : undefined}>
      <span className="phone-app__tile">{app.closingHour ?? <ClosedLockIcon />}</span>
      {app.name}
    </div>
  )
}
