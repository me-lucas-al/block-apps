import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { BRAND_ICONS } from './brandIcons.mjs'

const REPOSITORY_ROOT = fileURLToPath(new URL('../../..', import.meta.url))
const MARK_SVG = readFileSync(new URL('../assets/mark.svg', import.meta.url), 'utf8')
const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]
const RENDERED_ICON_PATTERN = /<img alt="([^"]+)" src="data:image\/png;base64,([^"]+)"/g

function findBrowser() {
  const browserPath = BROWSER_CANDIDATES.find((candidate) => candidate && existsSync(candidate))
  if (!browserPath) throw new Error('Chrome not found. Set CHROME_PATH.')
  return browserPath
}

function paintMark({ shutter, opening }) {
  return MARK_SVG.replace(/<style>[\s\S]*?<\/style>/, '')
    .replace('<svg ', '<svg width="1024" height="1024" ')
    .replaceAll('class="shutter"', `fill="${shutter}"`)
    .replaceAll('class="opening"', `fill="${opening}"`)
}

async function drawIconsInPage(icons) {
  for (const { file, size, background, cornerRatio, markRatio, svg } of icons) {
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const isOpaque = background !== null && cornerRatio === 0
    const context = canvas.getContext('2d', { alpha: !isOpaque })
    if (background) {
      context.fillStyle = background
      context.beginPath()
      context.roundRect(0, 0, size, size, size * cornerRatio)
      context.fill()
    }
    if (markRatio > 0) {
      const mark = new Image()
      mark.src = `data:image/svg+xml,${encodeURIComponent(svg)}`
      await mark.decode()
      const markSize = Math.round(size * markRatio)
      const offset = Math.round((size - markSize) / 2)
      context.drawImage(mark, offset, offset, markSize, markSize)
    }
    const renderedIcon = document.createElement('img')
    renderedIcon.alt = file
    renderedIcon.src = canvas.toDataURL('image/png')
    document.body.append(renderedIcon)
  }
}

function buildDrawingPage() {
  const icons = BRAND_ICONS.map((icon) => ({ ...icon, svg: paintMark(icon.colors) }))
  return `<!doctype html><body><script>${drawIconsInPage}\ndrawIconsInPage(${JSON.stringify(icons)})</script></body>`
}

function renderPageInBrowser(pageHtml) {
  const workFolder = mkdtempSync(join(tmpdir(), 'brand-icons-'))
  try {
    const pagePath = join(workFolder, 'icons.html')
    writeFileSync(pagePath, pageHtml)
    const browserArguments = ['--headless=new', '--disable-gpu', `--user-data-dir=${join(workFolder, 'profile')}`]
    const renderingArguments = ['--virtual-time-budget=10000', '--dump-dom', pathToFileURL(pagePath).href]
    return execFileSync(findBrowser(), [...browserArguments, ...renderingArguments], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    })
  } finally {
    rmSync(workFolder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  }
}

const renderedIcons = [...renderPageInBrowser(buildDrawingPage()).matchAll(RENDERED_ICON_PATTERN)]
if (renderedIcons.length !== BRAND_ICONS.length) throw new Error('Some icons were not rendered.')

for (const [, file, pngBase64] of renderedIcons) {
  const iconPath = join(REPOSITORY_ROOT, file)
  mkdirSync(dirname(iconPath), { recursive: true })
  writeFileSync(iconPath, Buffer.from(pngBase64, 'base64'))
  console.log(file)
}
