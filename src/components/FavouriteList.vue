<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import AppIcon from './AppIcon.vue'
import FavouriteItem from './FavouriteItem.vue'
import { useColorStore } from '../store'

const store = useColorStore()
const { favList, colorRGB } = storeToRefs(store)
const { deleteColor, selectColor, clearList } = store
const hasFavourites = computed(() => favList.value.length > 0)
const favouritesTitle = computed(() => hasFavourites.value
  ? 'Your favourites'
  : "You still don't have any favourite color...")
const favourites = computed(() => favList.value.map((color, index) => ({
  color,
  index,
  selected: color === colorRGB.value
})))
</script>

<template>
  <section class="favourites">
    <div class="favourites-header">
      <h2 class="favourites-title">
        <AppIcon
          name="heart"
          class="favourites-heart"
        />
        <span>{{ favouritesTitle }}</span>
      </h2>
      <button
        v-if="hasFavourites"
        type="button"
        class="clear-favourites"
        @click="clearList"
      >
        <AppIcon name="trash" />
        Clear all
      </button>
    </div>

    <div class="favourite-grid">
      <FavouriteItem
        v-for="favourite in favourites"
        :key="favourite.color"
        :color="favourite.color"
        :index="favourite.index"
        :selected="favourite.selected"
        @select="selectColor"
        @delete="deleteColor"
      />
    </div>
  </section>
</template>

<style scoped>
.favourites {
  margin-top: 24px;
}
.favourites-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}
.favourites-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  margin: 0;
  font-size: var(--section-title-size);
  line-height: 1.4;
}
.favourites-title span {
  color: var(--color-text-muted);
  font-size: inherit;
  font-weight: 500;
}
.favourites-heart {
  display: block;
  flex: 0 0 1em;
  width: 1em;
  height: 1em;
  color: var(--color-favourite);
}
.clear-favourites {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 4px;
  font-weight: 400;
  border: 0;
  box-shadow: none;
  background: transparent;
  color: var(--color-text-muted);
  flex-shrink: 0;
  margin: 0;
  font-size: var(--text-size);
}
.clear-favourites:hover {
  background: var(--color-surface-hover);
  color: var(--color-text-hover);
}
.clear-favourites:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}
.favourite-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 600px) {
  .favourite-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (max-width: 480px) {
  .favourite-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .favourites-header {
    flex-wrap: wrap;
  }
}
@media (max-width: 360px) {
  .favourite-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
