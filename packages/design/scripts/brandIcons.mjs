const PETROL = '#1d4155'
const BRAND_COLORS = { lock: '#e4edef', keyhole: '#f5b83d' }
const MONOCHROME_COLORS = { lock: '#ffffff', keyhole: 'none' }
const EXTENSION_SIZES = [16, 32, 48, 128]

const extensionIcons = EXTENSION_SIZES.map((size) => ({
  file: `apps/extension/icons/icon-${size}.png`,
  size,
  background: PETROL,
  cornerRatio: 0.22,
  markRatio: 0.625,
  colors: BRAND_COLORS,
}))

export const BRAND_ICONS = [
  ...extensionIcons,
  {
    file: 'apps/web/public/email-mark.png',
    size: 96,
    background: null,
    cornerRatio: 0,
    markRatio: 1,
    colors: { lock: PETROL, keyhole: '#f5b83d' },
  },
  {
    file: 'apps/mobile/assets/icon.png',
    size: 1024,
    background: PETROL,
    cornerRatio: 0,
    markRatio: 0.5,
    colors: BRAND_COLORS,
  },
  {
    file: 'apps/mobile/assets/android-icon-background.png',
    size: 512,
    background: PETROL,
    cornerRatio: 0,
    markRatio: 0,
    colors: BRAND_COLORS,
  },
  {
    file: 'apps/mobile/assets/android-icon-foreground.png',
    size: 512,
    background: null,
    cornerRatio: 0,
    markRatio: 0.36,
    colors: BRAND_COLORS,
  },
  {
    file: 'apps/mobile/assets/android-icon-monochrome.png',
    size: 432,
    background: null,
    cornerRatio: 0,
    markRatio: 0.36,
    colors: MONOCHROME_COLORS,
  },
]
