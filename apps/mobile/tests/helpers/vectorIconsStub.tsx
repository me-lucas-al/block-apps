type IconStubProps = {
  name: string
  size?: number
  color?: string
}

export function MaterialCommunityIcons({ name }: IconStubProps) {
  return <span data-testid={`icon-${name}`} data-icon={name} aria-hidden="true" />
}
