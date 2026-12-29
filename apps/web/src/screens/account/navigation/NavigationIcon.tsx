import type { SignedInRouteName } from '../../../routing/routes'

const ICON_PATHS: Readonly<Record<SignedInRouteName, string>> = {
  account: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z',
  rules: 'M5 4h3v16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM16 4h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3ZM12 4v16',
  accountDevices: 'M5 17V6a1 1 0 0 1 1-1h12M3 20h9M15 9h5a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z',
  accountSettings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
}

type NavigationIconProps = {
  readonly routeName: SignedInRouteName
}

export function NavigationIcon({ routeName }: NavigationIconProps) {
  return (
    <svg className="navigation-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICON_PATHS[routeName]} />
    </svg>
  )
}
