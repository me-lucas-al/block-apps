import { MaterialCommunityIcons } from '@expo/vector-icons'
import type { ComponentProps } from 'react'

export type SystemIconName = ComponentProps<typeof MaterialCommunityIcons>['name']

type SystemIconProps = {
  name: SystemIconName
  size?: number
  color: string
}

export function SystemIcon({ name, size = 20, color }: SystemIconProps) {
  return (
    <MaterialCommunityIcons
      name={name}
      size={size}
      color={color}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    />
  )
}
