<script setup lang="ts">
import { computed } from 'vue'
import GitHubLink from './components/GitHubLink.vue'
import ColorSelector from './components/ColorSelector.vue'
import ColorPreview from './components/ColorPreview.vue'
import FavouriteList from './components/FavouriteList.vue'
import { useColorStore } from './store'

const store = useColorStore()
const headerColorStyle = computed(() => ({ backgroundColor: store.colorRGB }))
store.reset()
</script>

<template>
  <div class="playground">
    <div class="playground-panel">
      <header class="playground-header">
        <h1>
          <span
            class="header-color"
            :style="headerColorStyle"
            aria-hidden="true"
          ></span>
          Color Playground
        </h1>
      </header>

      <main class="playground-content">
        <ColorPreview>
          <div class="color-selectors">
            <ColorSelector type="red" />
            <ColorSelector type="green" />
            <ColorSelector type="blue" />
          </div>
        </ColorPreview>
        <FavouriteList />
      </main>
    </div>

    <footer class="footer">
      <GitHubLink
        href="https://github.com/ozoono/vue-color-playground"
        username="ozoono"
      />
    </footer>
  </div>
</template>

<style>
.playground {
  font-family: var(--font-family);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--color-text);
  font-size: var(--text-size);
  margin: 60px auto;
  width: min(640px, calc(100% - 32px));
}
.color-selectors {
  display: grid;
  align-content: center;
  gap: 12px;
  min-width: 0;
}
.color-selectors .field {
  margin: 0;
}
.playground-panel {
  overflow: hidden;
  border: 1px solid var(--color-panel-border);
  border-radius: 5px;
  background: var(--color-surface);
  box-shadow: 0 1px 2px var(--color-shadow);
}
.playground-header {
  padding: 14px;
  border-bottom: 1px solid var(--color-panel-border);
  background: var(--color-surface);
}
.playground-content {
  padding: 14px;
}
.playground-header h1 {
  display: flex;
  align-items: center;
  gap: 0.6em;
  margin: 0;
  font-size: var(--title-size);
}
.header-color {
  display: inline-block;
  flex: 0 0 1em;
  width: 1em;
  height: 1em;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px var(--color-border-indicator);
}
.footer {
  margin-top: 20px;
  margin-bottom: 24px;
  text-align: right;
}
</style>
