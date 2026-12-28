import { readBrowserTarget } from '../shared/browser/browserTarget'
import { composeBackground } from './composition'
import { registerGoogleSignInListener } from './googleSignInListener'
import { registerListeners } from './listeners'
import { registerProtectionListeners } from './protectionListeners'
import { registerSearchNavigationListeners } from './searchNavigationListeners'

const services = composeBackground(readBrowserTarget())
registerListeners(services)
registerSearchNavigationListeners(services)
registerProtectionListeners(services)
registerGoogleSignInListener(services)
