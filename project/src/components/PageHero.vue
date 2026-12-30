<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  image: { type: String, default: '/afbeeldingen/bonen-band.jpg' },
  titleId: { type: String, default: 'page-title' },
})
</script>

<template>
  <section class="hero" :aria-labelledby="titleId">
    <img class="hero__image" :src="image" alt="" />
    <div class="hero__text">
      <h1 :id="titleId" class="hero__title">{{ title }}</h1>
      <p v-if="subtitle" class="hero__subtitle">{{ subtitle }}</p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 9.375rem;
  overflow: hidden;
  background: var(--color-bg-inverse);
}

.hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-bg-inverse);
  opacity: 0.62;
}

.hero__text {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  width: 100%;
  max-width: var(--layout-content-max);
  margin-inline: auto;
  padding: var(--spacing-xl) var(--spacing-md);
}

.hero__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-2xl);
  color: var(--color-text-on-dark);
}

.hero__subtitle {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-brand-accent-soft);
}

@media (min-width: 37.5rem) {
  .hero__text {
    padding-inline: var(--spacing-xl);
  }
}

@media (min-width: 64rem) {
  .hero {
    min-height: 18.75rem;
  }

  .hero__text {
    padding-inline: var(--spacing-3xl);
  }

  .hero__title {
    font-size: var(--font-size-4xl);
    line-height: var(--font-line-height-3xl);
  }

  .hero__subtitle {
    font-size: var(--font-size-lg);
    line-height: var(--font-line-height-lg);
  }
}

/* Mobiel (onder 600px): tekst gecentreerd */
@media (max-width: 37.4375rem) {
  .hero__text {
    text-align: center;
  }
}
</style>
