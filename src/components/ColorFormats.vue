<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import ColorFormat from './ColorFormat.vue'
import { useColorStore } from '../store'

const store = useColorStore()
const { currentColor, colorHex, colorOKLCH, colorHSL } = storeToRefs(store)
const rgbDisplay = computed(() =>
  `(${currentColor.value.red}, ${currentColor.value.green}, ${currentColor.value.blue})`
)
const rgbCopyText = computed(() => `rgb${rgbDisplay.value}`)
const hslDisplay = computed(() => colorHSL.value.replace(/^hsl/, ''))
const oklchDisplay = computed(() => colorOKLCH.value.replace(/^oklch/, ''))
</script>

<template>
  <div class="color-formats">
    <ColorFormat
      label="RGB"
      :value="rgbDisplay"
      :copy-text="rgbCopyText"
    />
    <ColorFormat
      label="Hex"
      :value="colorHex"
    />
    <ColorFormat
      label="HSL"
      :value="hslDisplay"
      :copy-text="colorHSL"
    />
    <ColorFormat
      label="OKLCH"
      :value="oklchDisplay"
      :copy-text="colorOKLCH"
    />
  </div>
</template>

<style scoped>
.color-formats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 16px;
}
@media (max-width: 480px) {
  .color-formats {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
