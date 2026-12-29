import {
  ADULT_HOST_FRAGMENTS,
  ADULT_HOSTS,
  ADULT_SEARCH_KEYWORDS,
  ADULT_TOP_LEVEL_DOMAINS,
  BROWSER_PROTECTION_TARGETS,
  ORDINARY_WORDS_WITH_ADULT_FRAGMENTS,
  SEARCH_ENGINES,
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

function withoutEscapedSlashes(pattern: RegExp): string {
  return pattern.source.replaceAll('\\/', '/')
}

describe('Kotlin browsing catalogs', () => {
  it('lists the same adult hosts as core', () => {
    const adultHosts = readKotlin('adult/AdultHosts.kt')
    expect(readKotlinList(adultHosts, 'HOSTS')).toEqual(ADULT_HOSTS)
    expect(readKotlinList(adultHosts, 'TOP_LEVEL_DOMAINS')).toEqual(ADULT_TOP_LEVEL_DOMAINS)
    expect(readKotlinList(adultHosts, 'FRAGMENTS')).toEqual(ADULT_HOST_FRAGMENTS)
    expect(readKotlinList(adultHosts, 'ORDINARY_WORDS')).toEqual(ORDINARY_WORDS_WITH_ADULT_FRAGMENTS)
  })

  it('lists the same adult search keywords as core', () => {
    const keywords = readKotlinList(readKotlin('adult/AdultSearchKeywords.kt'), 'KEYWORDS')
    expect(keywords).toEqual(ADULT_SEARCH_KEYWORDS)
  })

  it('knows the same search engines as core', () => {
    const searchEngines = readKotlin('search/SearchEngines.kt')
    expect(readTexts(searchEngines, /hostPattern = Regex\("""(.+)"""\)/g)).toEqual(
      SEARCH_ENGINES.map(({ hostPattern }) => withoutEscapedSlashes(hostPattern)),
    )
    expect(readTexts(searchEngines, /pathPattern = Regex\("""(.+)"""\)/g)).toEqual(
      SEARCH_ENGINES.map(({ pathPattern }) => withoutEscapedSlashes(pathPattern)),
    )
    expect(readTexts(searchEngines, /queryParameters = listOf\(([^)]+)\)/g)).toEqual(
      SEARCH_ENGINES.map(({ queryParameters }) => queryParameters.map((name) => `"${name}"`).join(', ')),
    )
  })

  it('uses the same protection targets as core', () => {
    const targets = readTexts(readKotlin('decision/BrowsingRulesReader.kt'), /_TARGET = "([^"]+)"/g)
    expect(targets).toEqual(BROWSER_PROTECTION_TARGETS)
  })
})
