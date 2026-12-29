import type { Hono } from 'hono'
import type { ApiEnv } from '../http/app/ApiEnv'

export type LocalApps = {
  readonly apiApp: Hono<ApiEnv>
  readonly adminApp: Hono<ApiEnv>
  readonly accountApp: Hono<ApiEnv>
  readonly dnsApp: Hono
}
