export function readWebHostname(url: string): string | null {
  try {
    const parsed = new URL(url)
    const isWebPage = parsed.protocol === 'https:' || parsed.protocol === 'http:'
    return isWebPage ? parsed.hostname : null
  } catch {
    return null
  }
}
