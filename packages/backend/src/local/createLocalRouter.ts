import { Hono } from 'hono'
import { cors } from 'hono/cors'
import type { ApiEnv } from '../http/app/ApiEnv'
import { isAllowedLocalOrigin } from './isAllowedLocalOrigin'
import type { LocalApps } from './LocalApps'
import { requireLocalHost } from './requireLocalHost'

export type LocalRouterOptions = {
  readonly allowedOrigins: readonly string[]
  readonly allowedHosts: readonly string[]
}

const ACCOUNT_PATH = /^\/(account$|deleted-accounts\/)/
const LOOPBACK_HOSTNAMES = ['localhost', '127.0.0.1', '[::1]']

export function createLocalRouter(
  { apiApp, adminApp, accountApp, dnsApp }: LocalApps,
  options: LocalRouterOptions,
) {
  const acceptedHosts = new Set([...LOOPBACK_HOSTNAMES, ...options.allowedHosts])
  const router = new Hono<ApiEnv>()
  router.use(requireLocalHost(acceptedHosts))
  router.use(
    cors({
      origin: (origin) => (isAllowedLocalOrigin(origin, options.allowedOrigins) ? origin : null),
      allowHeaders: ['authorization', 'content-type', 'x-rule-protection-password'],
      allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    }),
  )
  router.all('*', (context) => {
    const pathname = new URL(context.req.url).pathname
    if (pathname.startsWith('/dns-query/')) {
      return dnsApp.fetch(context.req.raw, context.env)
    }
    if (ACCOUNT_PATH.test(pathname)) return accountApp.fetch(context.req.raw, context.env)
    const targetApp = pathname.startsWith('/admin') ? adminApp : apiApp
    return targetApp.fetch(context.req.raw, context.env)
  })
  return router
}
