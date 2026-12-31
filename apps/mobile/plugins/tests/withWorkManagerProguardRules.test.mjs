import { createRequire } from 'node:module'
import { describe, expect, it } from 'vitest'

const require = createRequire(import.meta.url)
const {
  WORK_MANAGER_PROGUARD_RULES,
  appendMissingProguardRules,
} = require('../withWorkManagerProguardRules.js')

describe('appendMissingProguardRules', () => {
  it('appends every Room and WorkManager keep rule while preserving existing rules', () => {
    const initial = '-keep class com.example.Existing { *; }'

    const updated = appendMissingProguardRules(initial)

    expect(updated).toContain(initial)
    for (const rule of WORK_MANAGER_PROGUARD_RULES) {
      expect(updated).toContain(rule)
    }
  })

  it('does not duplicate rules when run more than once', () => {
    const once = appendMissingProguardRules('-keep class com.example.Existing { *; }\n')
    const twice = appendMissingProguardRules(once)

    expect(twice).toBe(once)
  })
})
