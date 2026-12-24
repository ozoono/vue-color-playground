<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ href: string; username: string }>()
const displayName = computed(() => `@${props.username}`)
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener"
    title="View the source code on GitHub"
    class="github-link"
  >
    <AppIcon
      name="github"
      class="github-link__icon"
    />
    <span>{{ displayName }}</span>
  </a>
</template>

<style scoped>
.github-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--color-surface-hover);
  color: var(--color-icon);
  font-size: var(--text-size);
  text-decoration: none;
}
.github-link:hover {
  background: var(--color-surface-active);
  color: var(--color-text-strong);
}
.github-link:focus-visible {
  outline: 2px solid var(--color-text-muted);
  outline-offset: 4px;
  border-radius: 3px;
}
.github-link__icon {
  --icon-size: 16px;
}
</style>
