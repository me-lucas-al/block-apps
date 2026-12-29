import { useEffect } from 'react'
import { BackHandler } from 'react-native'

export function useHardwareBack(goBack: (() => void) | undefined): void {
  useEffect(() => {
    if (!goBack) return
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      goBack()
      return true
    })
    return () => subscription.remove()
  }, [goBack])
}
