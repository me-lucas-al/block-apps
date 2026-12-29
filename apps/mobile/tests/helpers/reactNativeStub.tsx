import type { ReactNode } from 'react'

type StubProps = {
  children?: ReactNode
  accessibilityLabel?: string
  accessibilityRole?: string
  accessibilityState?: { checked?: boolean; busy?: boolean }
  testID?: string
  disabled?: boolean
  onPress?: () => void
}

type FlatListStubProps<Entry> = {
  data: readonly Entry[]
  keyExtractor: (entry: Entry) => string
  renderItem: (row: { item: Entry }) => ReactNode
  ListHeaderComponent?: ReactNode
  ListEmptyComponent?: ReactNode
}

function readAccessibleAttributes({ accessibilityLabel, accessibilityRole, testID }: StubProps) {
  return { 'aria-label': accessibilityLabel, role: accessibilityRole, 'data-testid': testID }
}

export function View(props: StubProps) {
  return <div {...readAccessibleAttributes(props)}>{props.children}</div>
}

export function Text(props: StubProps) {
  return <span {...readAccessibleAttributes(props)}>{props.children}</span>
}

export function Pressable(props: StubProps) {
  return (
    <button
      type="button"
      {...readAccessibleAttributes(props)}
      aria-checked={props.accessibilityState?.checked}
      disabled={props.disabled}
      onClick={props.onPress}
    >
      {props.children}
    </button>
  )
}

export function FlatList<Entry>(props: FlatListStubProps<Entry>) {
  const { data, keyExtractor, renderItem, ListHeaderComponent, ListEmptyComponent } = props
  return (
    <div>
      {ListHeaderComponent}
      {data.length === 0 && ListEmptyComponent}
      {data.map((entry) => (
        <div key={keyExtractor(entry)}>{renderItem({ item: entry })}</div>
      ))}
    </div>
  )
}

export const StyleSheet = { create: <Styles,>(styles: Styles): Styles => styles }
export const Platform = { OS: 'android' }
export const useColorScheme = () => 'light'
