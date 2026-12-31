import 'react-native-url-polyfill/auto'
import { StatusBar } from 'expo-status-bar'
import { useMemo } from 'react'
import { ActivityIndicator } from 'react-native'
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
  const services = useMemo(() => createServices(), [])
  const colors = useThemeColors()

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
