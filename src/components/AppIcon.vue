<script setup lang="ts">
import { computed } from 'vue'

type IconName = 'heart' | 'trash' | 'eye' | 'copy' | 'check' | 'github'
interface IconDefinition {
  viewBox: string
  fill: string
  stroke: string
  paths: string[]
}

const props = defineProps<{ name: IconName }>()
const outlines: Record<Exclude<IconName, 'github'>, string[]> = {
  heart: ['M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z'],
  trash: ['M3 6h18M9 6V4h6v2M5 6l1 14h12l1-14M10 10v6M14 10v6'],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z', 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'],
  copy: ['M9 9h12v12H9z', 'M5 15H3V3h12v2'],
  check: ['m5 12 4 4L19 6']
}
const githubPath = 'M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656'

const icon = computed<IconDefinition>(() => {
  if (props.name === 'github') {
    return { viewBox: '0 0 16 16', fill: 'currentColor', stroke: 'none', paths: [githubPath] }
  }
  return { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', paths: outlines[props.name] }
})
</script>

<template>
  <svg
    class="app-icon"
    :viewBox="icon.viewBox"
    :fill="icon.fill"
    :stroke="icon.stroke"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      v-for="(path, index) in icon.paths"
      :key="index"
      :d="path"
    />
  </svg>
</template>

<style scoped>
.app-icon {
  display: block;
  flex-shrink: 0;
  width: var(--icon-size, 1em);
  height: var(--icon-size, 1em);
}
</style>
