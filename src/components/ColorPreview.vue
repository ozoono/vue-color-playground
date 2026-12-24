<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import ColorFormats from './ColorFormats.vue'
import AppIcon from './AppIcon.vue'
import { useColorStore } from '../store'

const store = useColorStore()
const { colorRGB } = storeToRefs(store)
const { saveColor } = store
const previewStyle = computed(() => ({ backgroundColor: colorRGB.value }))
</script>

<template>
  <div class="color-editor">
    <div
      class="colorSample"
      :style="previewStyle"
    >
      <button
        type="button"
        class="icon-button save-color"
        aria-label="Save favourite color"
        title="Save favourite color"
        @click="saveColor"
      >
        <AppIcon name="heart" />
      </button>
    </div>

    <div class="selector-panel">
      <slot />
    </div>

    <ColorFormats class="info" />
  </div>
</template>

<style scoped>
.color-editor {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 24px;
  align-items: stretch;
}
.selector-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}
.colorSample {
  position: relative;
  min-height: 220px;
  margin: 0;
  border: 1px solid var(--color-border-subtle);
  border-radius: 5px;
}
.save-color {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: var(--color-overlay);
}
.save-color:hover {
  background: var(--color-surface);
}
.info {
  grid-column: 1 / -1;
}
@media (max-width: 480px) {
  .color-editor {
    grid-template-columns: minmax(0, 1fr);
  }
  .colorSample {
    min-height: 180px;
  }
}
</style>
