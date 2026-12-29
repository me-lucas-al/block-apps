import { describeLastSeen } from '../../../devices/describeLastSeen'

type DeviceLastSeenProps = {
  readonly lastSeen: string
  readonly now: Date
}

export function DeviceLastSeen({ lastSeen, now }: DeviceLastSeenProps) {
  const description = describeLastSeen(lastSeen, now)

  if (!description) return <p className="account-note">Último acesso não informado</p>
  return (
    <p className="account-note">
      Último acesso {description.relative} (<time dateTime={lastSeen}>{description.absolute}</time>)
    </p>
  )
}
