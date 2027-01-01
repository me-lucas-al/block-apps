import { Pressable, Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { fontFamily } from '../../theme/fonts'
import { useThemeColors } from '../../theme/useThemeColors'
import { SystemIcon, type SystemIconName } from '../ui/SystemIcon'

export type AppTab = 'home' | 'groups' | 'profile'

type TabEntry = {
  readonly id: AppTab
  readonly label: string
  readonly activeIcon: SystemIconName
  readonly inactiveIcon: SystemIconName
}

const TABS: readonly TabEntry[] = [
  { id: 'home', label: 'Início', activeIcon: 'home', inactiveIcon: 'home-outline' },
  { id: 'groups', label: 'Grupos', activeIcon: 'layers', inactiveIcon: 'layers-outline' },
  {
    id: 'profile',
    label: 'Perfil',
    activeIcon: 'account-circle',
    inactiveIcon: 'account-circle-outline',
  },
]

type BottomMenuProps = {
  activeTab: AppTab
  onSelectTab: (tab: AppTab) => void
}

export function BottomMenu({ activeTab, onSelectTab }: BottomMenuProps) {
  const styles = useBottomMenuStyles()
  const colors = useThemeColors()

  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const active = activeTab === tab.id
        const color = active ? colors.primary : colors.mutedInk
        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: active }}
            onPress={() => onSelectTab(tab.id)}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
          >
            <SystemIcon name={active ? tab.activeIcon : tab.inactiveIcon} size={22} color={color} />
            <Text style={[styles.label, { color }, active && styles.activeLabel]}>{tab.label}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const useBottomMenuStyles = createThemedStyles((colors) => ({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    minHeight: 70,
    paddingVertical: 6,
    backgroundColor: colors.navBg,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 48,
    minWidth: 64,
  },
  pressed: { opacity: 0.7 },
  label: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 12,
    includeFontPadding: false,
    textAlign: 'center',
    width: '100%',
  },
  activeLabel: {
    fontFamily: fontFamily.bodySemi,
  },
}))
