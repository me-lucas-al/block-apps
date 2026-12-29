const LINEAR_THRESHOLD = 0.04045

function toLinearChannel(hexColor: string, offset: number): number {
  const channel = Number.parseInt(hexColor.slice(offset, offset + 2), 16) / 255
  return channel <= LINEAR_THRESHOLD ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
}

function relativeLuminance(hexColor: string): number {
  return (
    0.2126 * toLinearChannel(hexColor, 1) +
    0.7152 * toLinearChannel(hexColor, 3) +
    0.0722 * toLinearChannel(hexColor, 5)
  )
}

export function contrastRatio(firstColor: string, secondColor: string): number {
  const firstLuminance = relativeLuminance(firstColor)
  const secondLuminance = relativeLuminance(secondColor)
  const lighter = Math.max(firstLuminance, secondLuminance)
  const darker = Math.min(firstLuminance, secondLuminance)
  return (lighter + 0.05) / (darker + 0.05)
}
