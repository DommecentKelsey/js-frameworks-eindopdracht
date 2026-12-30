<script setup>
defineProps({
  image: { type: Object, required: true },
  isBag: { type: Boolean, default: false },
  roasts: { type: Array, required: true },
  activeId: { type: String, required: true },
})

const emit = defineEmits(['select-roast'])
</script>

<template>
  <div class="gallery">
    <div class="gallery__main" :class="{ 'gallery__main--bag': isBag }">
      <img :src="image.src" :alt="image.alt" width="1200" height="1040" />
    </div>
    <ul class="gallery__thumbs">
      <li v-for="item in roasts" :key="item.id">
        <button
          class="thumb"
          :class="{ 'thumb--active': item.id === activeId }"
          type="button"
          :aria-pressed="item.id === activeId"
          :aria-label="`Toon zak ${item.name.toLowerCase()}`"
          @click="emit('select-roast', item.id)"
        >
          <img :src="item.image" alt="" loading="lazy" width="600" height="750" />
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
  aspect-ratio: 600 / 520;
  overflow: hidden;
  background: var(--white);
  border-radius: var(--radius-lg);
}

.gallery__main img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery__main--bag img {
  object-fit: contain;
}

.gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.thumb {
  display: block;
  width: 100%;
  aspect-ratio: 189 / 140;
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
