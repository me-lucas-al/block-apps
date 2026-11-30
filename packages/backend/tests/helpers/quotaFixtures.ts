import type { BlockRule } from '@block-apps/core'
import { postRule } from './ruleFixtures'
import type { TestBackend } from './testBackends'

export function buildKeywordBody(index: number) {
  return { targetType: 'keyword', target: `palavra${index}`, mode: 'always' }
}

export function buildStoredKeywordRule(index: number): BlockRule {
  const { targetType, target } = buildKeywordBody(index)
  return { id: `${targetType}~${target}`, targetType: 'keyword', target, mode: 'always', windows: [] }
}

export function buildStoredSiteRule(domain: string): BlockRule {
  return { id: `site~${domain}`, targetType: 'site', target: domain, mode: 'always', windows: [] }
}

export async function postKeywordsInParallel(backend: TestBackend, attempts: number): Promise<number[]> {
  const replies = await Promise.all(
    Array.from({ length: attempts }, (_, index) => postRule(backend, buildKeywordBody(index))),
  )
  return replies.map((reply) => reply.status)
}
