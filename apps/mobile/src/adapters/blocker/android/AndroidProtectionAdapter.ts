import type { ProtectionCheck, ProtectionPort } from '../../../ports/protection/ProtectionPort'
import { ACCESSIBILITY_DISCLOSURE } from './accessibilityDisclosure'
import type { AndroidNativeModule } from './module/AndroidNativeModule'

type ProtectionNativeModule = Pick<
  AndroidNativeModule,
  | 'isAccessibilityEnabled'
  | 'openAccessibilitySettings'
  | 'isDeviceAdminActive'
  | 'requestDeviceAdmin'
>

export class AndroidProtectionAdapter implements ProtectionPort {
  constructor(private readonly nativeModule: ProtectionNativeModule) {}

  listChecks(): readonly ProtectionCheck[] {
    return [
      {
        id: 'accessibility',
        title: 'Serviço de acessibilidade',
        description: 'Necessário para bloquear apps, sites e pesquisas.',
        active: this.nativeModule.isAccessibilityEnabled(),
        actionLabel: 'Ativar',
        disclosure: ACCESSIBILITY_DISCLOSURE,
        performAction: () => this.nativeModule.openAccessibilitySettings(),
      },
      {
        id: 'device-admin',
        title: 'Proteção contra desinstalação',
        description: 'Exige desativar o administrador antes de desinstalar.',
        active: this.nativeModule.isDeviceAdminActive(),
        optional: true,
        actionLabel: 'Ativar',
        performAction: () => this.nativeModule.requestDeviceAdmin(),
      },
    ]
  }

  async requestAuthorizationOnFirstOpen(): Promise<void> {
    return
  }

  isDeviceProtected(): boolean {
    return this.nativeModule.isDeviceAdminActive()
  }
}
