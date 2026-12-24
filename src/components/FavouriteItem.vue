<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ color: string; index: number; selected: boolean }>()
const emit = defineEmits<{ select: [index: number]; delete: [index: number] }>()
const itemClasses = computed(() => ({ selected: props.selected }))
const itemStyle = computed(() => ({ backgroundColor: props.color }))
const ariaCurrent = computed(() => props.selected ? 'true' as const : undefined)
const selectLabel = computed(() => `Select ${props.color}`)
const deleteLabel = computed(() => `Delete ${props.color}`)

function selectItem() {
  emit('select', props.index)
}

function deleteItem() {
  emit('delete', props.index)
}
</script>

<template>
  <div
    class="favourite-item"
    :class="itemClasses"
    :style="itemStyle"
    :aria-current="ariaCurrent"
  >
    <div class="button-menu">
      <button
        type="button"
        class="icon-button"
        :aria-label="selectLabel"
        :aria-pressed="selected"
        title="Select color"
        @click="selectItem"
      >
        <AppIcon name="eye" />
      </button>
      <button
        type="button"
        class="icon-button"
        :aria-label="deleteLabel"
        title="Delete color"
        @click="deleteItem"
      >
        <AppIcon name="trash" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.favourite-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 48px;
  margin: 0;
  padding: 0;
  border: 1px solid var(--color-border-subtle);
  border-radius: 6px;
}
.favourite-item.selected {
  outline: 1px dotted var(--color-icon);
  outline-offset: 3px;
}
.button-menu {
  display: flex;
  gap: 4px;
  opacity: 0;
  pointer-events: none;
}
.favourite-item:hover .button-menu,
.favourite-item:focus-within .button-menu {
  opacity: 1;
  pointer-events: auto;
}
.button-menu .icon-button {
  margin: 0;
  background: var(--color-overlay-strong);
}
@media (hover: none) {
  .button-menu {
    opacity: 1;
    pointer-events: auto;
  }
}
</style>
