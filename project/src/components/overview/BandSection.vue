<script setup>
import vReveal from '../../directives/reveal'
</script>

<template>
  <section class="band" aria-labelledby="band-title">
    <img
      class="band__image"
      src="/afbeeldingen/bonen-band.jpg"
      alt=""
      loading="lazy"
      width="1280"
      height="960"
    />
    <div class="band__overlay"></div>
    <div v-reveal class="band__content">
      <h2 id="band-title" class="band__title">Geroost op bestelling.</h2>
      <p class="band__text">
        Binnen 7 dagen na het roosten bij je thuis, in een recyclebare brievenbusverpakking.
      </p>
    </div>
  </section>
</template>

<style scoped>
.band {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 21.25rem;
  overflow: hidden;
  text-align: center;
}

.band__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.band__overlay {
  position: absolute;
  inset: 0;
  background: var(--color-bg-inverse);
  opacity: 0.55;
}

.band__content {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-2xl) var(--page-padding);
  color: var(--color-text-on-dark);
}

.band__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: clamp(var(--font-size-3xl), 5vw, var(--font-size-4xl));
  font-weight: var(--font-weight-regular);
  line-height: 1.15;
}

.band__text {
  margin: 0;
  font-size: var(--font-size-lg);
  line-height: var(--font-line-height-lg);
}
</style>
