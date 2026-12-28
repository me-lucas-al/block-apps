import {
  ADULT_HOST_FRAGMENTS,
  ADULT_HOSTS,
  ADULT_SEARCH_KEYWORDS,
  ADULT_TOP_LEVEL_DOMAINS,
  BROWSER_PROTECTION_TARGETS,
  SEARCH_ENGINE_HOST_FRAGMENTS,
} from '@block-apps/core'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const BROWSING_FOLDER = join(
  __dirname,
  '../../../../../../modules/app-blocker/android/src/main/java/expo/modules/appblocker/browsing',
)

function readKotlin(relativePath: string): string {
  return readFileSync(join(BROWSING_FOLDER, relativePath), 'utf8')
}

function readTexts(kotlinSource: string, textPattern: RegExp): string[] {
  return [...kotlinSource.matchAll(textPattern)].map((match) => match[1] ?? '')
}

function readKotlinList(kotlinSource: string, listName: string): string[] {
  const listBody = new RegExp(`val ${listName} = listOf\\(([^)]*)\\)`).exec(kotlinSource)?.[1] ?? ''
  return readTexts(listBody, /"([^"]+)"/g)
}

describe('Kotlin browsing catalogs', () => {
  it('lists the same adult hosts as core', () => {
    const adultHosts = readKotlin('adult/AdultHosts.kt')
    expect(readKotlinList(adultHosts, 'HOSTS')).toEqual(ADULT_HOSTS)
    expect(readKotlinList(adultHosts, 'TOP_LEVEL_DOMAINS')).toEqual(ADULT_TOP_LEVEL_DOMAINS)
    expect(readKotlinList(adultHosts, 'FRAGMENTS')).toEqual(ADULT_HOST_FRAGMENTS)
  })

  it('lists the same adult search keywords as core', () => {
    const keywords = readKotlinList(readKotlin('adult/AdultSearchKeywords.kt'), 'KEYWORDS')
    expect(keywords).toEqual(ADULT_SEARCH_KEYWORDS)
  })

  it('knows the same search engines as core', () => {
    const searchEngines = readTexts(readKotlin('search/SearchEngines.kt'), /"([^"]+)" to listOf/g)
    expect(searchEngines).toEqual(SEARCH_ENGINE_HOST_FRAGMENTS)
  })

  it('uses the same protection targets as core', () => {
    const targets = readTexts(readKotlin('decision/BrowsingRulesReader.kt'), /_TARGET = "([^"]+)"/g)
    expect(targets).toEqual(BROWSER_PROTECTION_TARGETS)
  })
})
