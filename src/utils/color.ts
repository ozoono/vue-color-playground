import type { RGBColor } from '../store'

type Vector3 = [number, number, number]
type Matrix3 = [Vector3, Vector3, Vector3]

function multiply(matrix: Matrix3, vector: Vector3): Vector3 {
  const rowValue = (row: Vector3) =>
    row[0] * vector[0] + row[1] * vector[1] + row[2] * vector[2]
  return [rowValue(matrix[0]), rowValue(matrix[1]), rowValue(matrix[2])]
}

// sRGB → XYZ D65 → OKLab → OKLCH, following CSS Color 4:
// https://www.w3.org/TR/css-color-4/#color-conversion-code
export function rgbToOklch({ red, green, blue }: RGBColor): string {
  const linearize = (value: number) => {
    const channel = value / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  }
  const linear: Vector3 = [linearize(red), linearize(green), linearize(blue)]
  const xyz = multiply([
    [506752 / 1228815, 87881 / 245763, 12673 / 70218],
    [87098 / 409605, 175762 / 245763, 12673 / 175545],
    [7918 / 409605, 87881 / 737289, 1001167 / 1053270]
  ], linear)
  const lms = multiply([
    [0.819022437996703, 0.3619062600528904, -0.1288737815209879],
    [0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
    [0.0481771893596242, 0.2642395317527308, 0.6335478284694309]
  ], xyz)
  const [lightness, a, b] = multiply([
    [0.210454268309314, 0.7936177747023054, -0.0040720430116193],
    [1.9779985324311684, -2.4285922420485799, 0.450593709617411],
    [0.0259040424655478, 0.7827717124575296, -0.8086757549230774]
  ], [Math.cbrt(lms[0]), Math.cbrt(lms[1]), Math.cbrt(lms[2])])

  const chroma = Math.hypot(a, b)
  const achromatic = chroma <= 0.000004
  const hue = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360
  const hueText = achromatic ? 'none' : (Number(hue.toFixed(2)) % 360).toFixed(2)
  return `oklch(${(lightness * 100).toFixed(2)}% ${achromatic ? '0.0000' : chroma.toFixed(4)} ${hueText})`
}

export function rgbToHsl({ red, green, blue }: RGBColor): string {
  const r = red / 255
  const g = green / 255
  const b = blue / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  const lightness = (max + min) / 2
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1))
  let hue = 0

  if (delta !== 0) {
    if (max === r) hue = (g - b) / delta
    else if (max === g) hue = (b - r) / delta + 2
    else hue = (r - g) / delta + 4
    hue = (hue * 60 + 360) % 360
  }

  const roundedHue = Number(hue.toFixed(1)) % 360
  return `hsl(${roundedHue} ${Number((saturation * 100).toFixed(1))}% ${Number((lightness * 100).toFixed(1))}%)`
}
