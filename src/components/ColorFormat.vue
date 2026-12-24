<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ label: string; value: string; copyText?: string }>()
const status = ref<'idle' | 'copied' | 'error'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

const clipboardText = computed(() => props.copyText ?? props.value)
const copyLabel = computed(() => `Copy ${props.label}`)
const copyTitle = computed(() => status.value === 'copied' ? 'Copied!' : copyLabel.value)
const copyIcon = computed(() => status.value === 'copied' ? 'check' : 'copy')
const statusClasses = computed(() => ({ error: status.value === 'error' }))
const statusMessage = computed(() => {
  if (status.value === 'copied') return 'Copied!'
  if (status.value === 'error') return 'Could not copy. Select and copy the value.'
  return ''
})

watch([() => props.value, clipboardText], resetStatus)
onBeforeUnmount(() => clearTimeout(timer))

function resetStatus() {
  clearTimeout(timer)
  status.value = 'idle'
}

async function copyValue() {
  resetStatus()
  const value = clipboardText.value
  try {
    await navigator.clipboard.writeText(value)
    if (clipboardText.value !== value) return
    status.value = 'copied'
    timer = setTimeout(resetStatus, 2000)
  } catch {
    if (clipboardText.value === value) status.value = 'error'
  }
}
</script>

<template>
  <div class="color-format">
    <h2>
      <span class="format-label">
        {{ label }}
      </span>
      <span class="format-value">
        <code>{{ value }}</code>
        <button
          type="button"
          class="copy-button"
          :aria-label="copyLabel"
          :title="copyTitle"
          @click="copyValue"
        >
          <AppIcon :name="copyIcon" />
        </button>
      </span>
    </h2>
    <p
      class="copy-status"
      role="status"
      :class="statusClasses"
    >
      {{ statusMessage }}
    </p>
  </div>
</template>

<style scoped>
.color-format {
  min-width: 0;
}
h2 {
  margin: 0;
  font-size: var(--text-size);
  line-height: 1.4;
}
.format-label {
  display: block;
  margin-bottom: 6px;
  font-size: inherit;
  font-weight: 500;
  color: var(--color-text-muted);
}
.format-value {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 10px 36px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface-subtle);
}
.format-value:focus-within {
  border-color: var(--color-focus);
  box-shadow: 0 0 0 2px var(--color-focus-ring);
}
code {
  min-width: 0;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-variant-numeric: tabular-nums;
  font-size: var(--text-size);
  font-weight: 600;
  color: var(--color-text-strong);
  text-align: center;
  white-space: nowrap;
  user-select: all;
}
.copy-button {
  position: absolute;
  top: 50%;
  right: 4px;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
}
.copy-button:hover {
  background: var(--color-surface-hover);
  color: var(--color-text-hover);
}
.copy-button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.copy-status {
  min-height: 1.4em;
  margin: 4px 0 0;
  font-size: var(--text-size);
  color: var(--color-success);
}
.copy-status.error {
  color: var(--color-error);
}
</style>
