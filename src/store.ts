import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { rgbToHsl, rgbToOklch } from './utils/color'

export type ColorChannel = 'red' | 'green' | 'blue'
export type RGBColor = Record<ColorChannel, number>

export const useColorStore = defineStore('colors', () => {
  const currentColor = ref<RGBColor>({ red: 0, green: 0, blue: 0 })
  const favColors = ref<RGBColor[]>([])

  const colorHex = computed(() => '#' + Object.values(currentColor.value)
    .map(value => value.toString(16).padStart(2, '0')).join(''))
  const colorRGB = computed(() => `rgb( ${Object.values(currentColor.value).join()} )`)
  const colorHSL = computed(() => rgbToHsl(currentColor.value))
  const colorOKLCH = computed(() => rgbToOklch(currentColor.value))
  const favList = computed(() => favColors.value.map(color =>
    `rgb( ${Object.values(color).join()} )`))

  function updateColorLevel({ type, value }: { type: ColorChannel; value: number | string }) {
    currentColor.value[type] = Math.trunc(Number(value))
  }

  function reset() {
    currentColor.value = { red: 0, green: 0, blue: 0 }
  }

  function saveColor() {
    if (!favColors.value.some(color =>
      color.red === currentColor.value.red &&
      color.green === currentColor.value.green &&
      color.blue === currentColor.value.blue)) {
      favColors.value.push({ ...currentColor.value })
    }
  }

  function deleteColor(index: number) {
    favColors.value.splice(index, 1)
  }

  function selectColor(index: number) {
    const color = favColors.value[index]
    if (color) currentColor.value = { ...color }
  }

  function clearList() {
    favColors.value = []
  }

  return {
    currentColor,
    favColors,
    colorHex,
    colorRGB,
    colorOKLCH,
    colorHSL,
    favList,
    updateColorLevel,
    reset,
    saveColor,
    deleteColor,
    selectColor,
    clearList
  }
})
