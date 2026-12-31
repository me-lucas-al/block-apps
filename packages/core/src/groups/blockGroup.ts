export const GROUP_ITEM_TARGET_TYPES = ['app', 'site', 'keyword'] as const

export type GroupItemTargetType = (typeof GROUP_ITEM_TARGET_TYPES)[number]

export type BlockGroupItem = {
  readonly targetType: GroupItemTargetType
  readonly target: string
}

export type BlockGroup = {
  readonly id: string
  readonly name: string
  readonly enabled: boolean
  readonly items: readonly BlockGroupItem[]
  readonly updatedAt: string
}

export type NewBlockGroupInput = {
  readonly name: string
  readonly enabled?: boolean
  readonly items: readonly BlockGroupItem[]
}

export type UpdateBlockGroupInput = {
  readonly name?: string
  readonly enabled?: boolean
  readonly items?: readonly BlockGroupItem[]
}

export function isGroupItemTargetType(value: unknown): value is GroupItemTargetType {
  return typeof value === 'string' && GROUP_ITEM_TARGET_TYPES.includes(value as GroupItemTargetType)
}
