import 'react-native-url-polyfill/auto'
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter'
import {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans'
import { useFonts } from 'expo-font'
import { StatusBar } from 'expo-status-bar'
import { useMemo } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView, initialWindowMetrics } from 'react-native-safe-area-context'
import { RuleProtectionPromptModal } from './src/components/account/rule-protection/RuleProtectionPromptModal'
import { DisclosureGate } from './src/components/disclosure/DisclosureGate'
import { useBackgroundRulesSync } from './src/hooks/session/useBackgroundRulesSync'
import { useReleaseRulesWhenSignedOut } from './src/hooks/session/useReleaseRulesWhenSignedOut'
import { useSessionEmail } from './src/hooks/session/useSessionEmail'
import { useRequestAuthorizationOnFirstOpen } from './src/hooks/session/useRequestAuthorizationOnFirstOpen'
import { useSyncWhenAppIsActive } from './src/hooks/session/useSyncWhenAppIsActive'
import { HomeScreen } from './src/screens/HomeScreen'
import { LoginScreen } from './src/screens/LoginScreen'
import { ServicesProvider } from './src/services/ServicesContext'
import { createServices } from './src/services/createServices'
import { useThemeColors } from './src/theme/useThemeColors'

function Root() {
  const { email, loading } = useSessionEmail()
  const { syncFailure } = useSyncWhenAppIsActive(email)
  const { authorizationFailure } = useRequestAuthorizationOnFirstOpen(email)
  const colors = useThemeColors()
  useBackgroundRulesSync(email, loading)
  useReleaseRulesWhenSignedOut(email, loading)

  if (loading) {
    return (
      <ActivityIndicator
        accessibilityLabel="Abrindo o Block Apps…"
        color={colors.primary}
        size="large"
        style={{ flex: 1 }}
      />
    )
  }
  return (
    <DisclosureGate>
      {email ? (
        <HomeScreen email={email} syncFailure={syncFailure ?? authorizationFailure} />
      ) : (
        <LoginScreen />
      )}
    </DisclosureGate>
  )
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  })
  const services = useMemo(() => createServices(), [])
  const colors = useThemeColors()

  if (!fontsLoaded && !fontError) {
    return <View style={{ flex: 1, backgroundColor: colors.canvas }} />
  }

  return (
    <ServicesProvider services={services}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }}>
          <Root />
          <RuleProtectionPromptModal />
          <StatusBar style="auto" />
        </SafeAreaView>
      </SafeAreaProvider>
    </ServicesProvider>
  )
}
