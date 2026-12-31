import { pathToFileURL } from 'node:url'

const REQUIRED_HANDLERS = [
  'accountHandler',
  'adminHandler',
  'apiHandler',
  'customMessageHandler',
  'dnsHandler',
  'preSignUpHandler',
  'schedulerHandler',
]

export async function assertBundleLoads(bundlePath) {
  const bundle = await import(pathToFileURL(bundlePath).href)
  const missingHandlers = REQUIRED_HANDLERS.filter((name) => typeof bundle[name] !== 'function')
  if (missingHandlers.length === 0) return
  throw new Error(`lambda bundle is missing handlers: ${missingHandlers.join(', ')}`)
}
