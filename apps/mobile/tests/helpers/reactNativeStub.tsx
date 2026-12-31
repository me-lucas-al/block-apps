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

export function Image(props: { source?: { uri?: string } | number; accessibilityLabel?: string }) {
  const src = typeof props.source === 'object' ? props.source?.uri : String(props.source ?? '')
  return <img src={src} alt={props.accessibilityLabel ?? ''} />
}

export function Switch(props: { value?: boolean; disabled?: boolean; accessibilityLabel?: string; onValueChange?: (value: boolean) => void }) {
  return (
    <input
      type="checkbox"
      role="switch"
      aria-label={props.accessibilityLabel}
      checked={Boolean(props.value)}
      disabled={props.disabled}
      onChange={(event) => props.onValueChange?.(event.target.checked)}
    />
  )
}

export function TextInput(props: { value?: string; placeholder?: string; accessibilityLabel?: string; onChangeText?: (value: string) => void }) {
  return (
    <input
      aria-label={props.accessibilityLabel}
      placeholder={props.placeholder}
      value={props.value ?? ''}
      onChange={(event) => props.onChangeText?.(event.target.value)}
    />
  )
}

export const Alert = { alert: () => undefined }
export const StyleSheet = { create: <Styles,>(styles: Styles): Styles => styles }
export const Platform = { OS: 'android' }
export const useColorScheme = () => 'light'
export const useWindowDimensions = () => ({ width: 390, height: 844, scale: 3, fontScale: 1 })
