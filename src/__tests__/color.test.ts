import { describe, expect, it } from 'vitest'
import { rgbToHsl, rgbToOklch } from '../utils/color'

describe('sRGB to CSS OKLCH conversion', () => {
  it.each([
    [{ red: 0, green: 0, blue: 0 }, 'oklch(0.00% 0.0000 none)'],
    [{ red: 255, green: 255, blue: 255 }, 'oklch(100.00% 0.0000 none)'],
    [{ red: 128, green: 128, blue: 128 }, 'oklch(59.99% 0.0000 none)'],
    [{ red: 255, green: 0, blue: 0 }, 'oklch(62.80% 0.2577 29.23)'],
    [{ red: 0, green: 255, blue: 0 }, 'oklch(86.64% 0.2948 142.50)'],
    [{ red: 0, green: 0, blue: 255 }, 'oklch(45.20% 0.3132 264.05)']
  ])('converts %o to %s', (rgb, expected) => {
    expect(rgbToOklch(rgb)).toBe(expected)
  })
})


describe('sRGB to CSS HSL conversion', () => {
  it.each([
    [{ red: 0, green: 0, blue: 0 }, 'hsl(0 0% 0%)'],
    [{ red: 255, green: 255, blue: 255 }, 'hsl(0 0% 100%)'],
    [{ red: 128, green: 128, blue: 128 }, 'hsl(0 0% 50.2%)'],
    [{ red: 255, green: 0, blue: 0 }, 'hsl(0 100% 50%)'],
    [{ red: 0, green: 255, blue: 0 }, 'hsl(120 100% 50%)'],
    [{ red: 0, green: 0, blue: 255 }, 'hsl(240 100% 50%)']
  ])('converts %o to %s', (rgb, expected) => {
    expect(rgbToHsl(rgb)).toBe(expected)
  })
})
