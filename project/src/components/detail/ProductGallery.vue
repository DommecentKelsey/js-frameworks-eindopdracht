<script setup>
defineProps({
  image: { type: Object, required: true },
  photos: { type: Array, required: true },
  activeId: { type: String, required: true },
})

const emit = defineEmits(['select-photo'])
</script>

<template>
  <div class="gallery">
    <div class="gallery__main">
      <img :src="image.src" :alt="image.alt" width="800" height="1000" />
    </div>
    <ul class="gallery__thumbs">
      <li v-for="item in photos" :key="item.id">
        <button
          class="thumb"
          :class="{ 'thumb--active': item.id === activeId }"
          type="button"
          :aria-pressed="item.id === activeId"
          :aria-label="`Toon ${item.label}`"
          @click="emit('select-photo', item.id)"
        >
          <img :src="item.src" alt="" loading="lazy" width="800" height="1000" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.gallery {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  min-width: 0;
}

@media (min-width: 37.5rem) {
  .gallery {
    position: sticky;
    top: var(--spacing-lg);
    align-self: start;
  }
}

.gallery__main {
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--white);
  border-radius: var(--radius-lg);
}

.gallery__main img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4.5rem, 1fr));
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.thumb {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  padding: 0;
  overflow: hidden;
  background: var(--white);
  border: var(--border-width-thick) solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: transform 200ms var(--motion-ease);
}

.thumb:hover {
  transform: translateY(calc(-1 * var(--spacing-xs)));
}

.thumb--active {
  border-color: var(--color-brand-accent);
}

.thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(var(--spacing-lg));
  }
}

.gallery {
  animation: rise var(--motion-duration) var(--motion-ease) both;
}
</style>
