<script setup lang="ts">
import { computed } from 'vue'
import { useColorStore, type ColorChannel } from '../store'

const props = defineProps<{ type: ColorChannel }>()
const store = useColorStore()
const channelLabel = computed(() =>
  `(${props.type.charAt(0).toUpperCase()})${props.type.slice(1)}`
)
const primaryValue = computed({
  get: () => store.currentColor[props.type],
  set: (value: number | string) => store.updateColorLevel({ type: props.type, value })
})
const inputId = computed(() => `color-channel-${props.type}`)
</script>

<template>
  <div class="field">
    <div class="channel-heading">
      <label
        class="channel-label"
        :for="inputId"
      >
        {{ channelLabel }}:
      </label>
      <span class="channel-value">
        {{ primaryValue }}
      </span>
    </div>
    <input
      :id="inputId"
      v-model="primaryValue"
      type="range"
      min="0"
      max="255"
      :class="type"
    >
  </div>
</template>

<style scoped>
.channel-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 0;
  font-size: var(--text-size);
  line-height: 1.4;
  color: var(--color-text-strong);
  font-weight: 600;
}
.channel-label {
  color: var(--color-text-muted);
  font-weight: 500;
}
.channel-value {
  display: inline-block;
  width: 3ch;
  flex: 0 0 3ch;
  font: inherit;
  font-variant-numeric: tabular-nums;
  color: inherit;
  text-align: right;
}
input[type="range"] {
  width: 100%;
  -webkit-appearance: none;
  appearance: none;
  padding: 0;
  height: 8px;
  margin: 1rem 0;
  border-radius: 999px;
  background-color: var(--color-slider-track);
}

input[type="range"]:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 6px;
}

input[type="range"]::-moz-range-track {
  background: none;
  border: 0;
}

input[type="range"]::-moz-focus-outer {
  border: 0;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  height: 1.5rem;
  width: 1.5rem;
  background: var(--color-surface);
  background: var(--color-surface) linear-gradient(transparent, var(--color-slider-thumb-shade));
  box-shadow: 0 1px 2px 0 var(--color-shadow-strong), 0 0 0 1px var(--color-shadow-strong) inset;
}

input[type="range"]::-moz-range-thumb {
  height: 1.5rem;
  width: 1.5rem;
  background: var(--color-surface);
  background: var(--color-surface) linear-gradient(transparent, var(--color-slider-thumb-shade));
  box-shadow: 0 1px 2px 0 var(--color-shadow-strong), 0 0 0 1px var(--color-shadow-strong) inset;
}

input[type="range"].red{
  background: linear-gradient(to right, var(--color-channel-red-soft), var(--color-channel-red));
}
input[type="range"].green{
  background: linear-gradient(to right, var(--color-channel-green-soft), var(--color-channel-green));
}
input[type="range"].blue{
  background: linear-gradient(to right, var(--color-channel-blue-soft), var(--color-channel-blue));
}
</style>
