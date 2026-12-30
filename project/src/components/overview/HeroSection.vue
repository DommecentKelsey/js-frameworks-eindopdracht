<script setup>
import { RouterLink } from 'vue-router'
import RatingStars from '../RatingStars.vue'
import LabelPill from '../LabelPill.vue'

defineProps({
  rating: { type: Number, required: true },
  reviewCount: { type: Number, required: true },
  inStock: { type: Boolean, required: true },
  shipping: { type: Object, required: true },
})
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <img
      class="hero__image"
      src="/afbeeldingen/hero.jpg"
      alt=""
      fetchpriority="high"
      width="1536"
      height="864"
    />
    <div class="hero__overlay"></div>
    <div class="container hero__container">
      <div class="hero__text">
        <p class="eyebrow">ELKE MAAND EEN NIEUWE HERKOMST AAN JE DEUR</p>
        <h1 id="hero-title" class="hero__title">
          Elke maand een <em class="hero__title-accent">nieuwe herkomst.</em>
        </h1>
        <p class="lead">
          Verse specialty koffie van kleine boerderijen, elke maand aan je deur. Pauzeer, sla over
          of zeg op wanneer je wilt.
        </p>
        <div class="hero__buttons">
          <RouterLink class="button" :to="{ name: 'overview', hash: '#shop' }">
            Kies je box
          </RouterLink>
          <RouterLink class="button button--outline" :to="{ name: 'overview', hash: '#box' }">
            Hoe het werkt
          </RouterLink>
        </div>
        <div class="hero__rating">
          <RatingStars :score="rating" :review-count="reviewCount" />
          <span v-if="inStock" class="hero__stock">· Op voorraad</span>
        </div>
        <ul class="labels">
          <li><LabelPill tone="success">Fair trade</LabelPill></li>
          <li v-if="shipping.cost === 0">
            <LabelPill>Gratis verzending in {{ shipping.days }} dagen</LabelPill>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 45rem;
  overflow: hidden;
}

.hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: var(--color-overlay-hero);
}

.hero__container {
  position: relative;
  padding-block: var(--spacing-2xl);
}

.hero__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-lg);
  max-width: 38.75rem;
}

.hero__title {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: clamp(var(--font-size-3xl), 6vw, calc(var(--font-size-4xl) * 1.5));
  font-weight: var(--font-weight-regular);
  line-height: 1.05;
  color: var(--color-text-primary);
}

.hero__title-accent {
  color: var(--color-brand-accent);
}

.hero__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.hero__rating {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-sm);
}

.hero__stock {
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

/* Hero: tekst schuift na elkaar naar boven, foto zoomt traag in */
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(var(--spacing-lg));
  }
}

@keyframes slow-zoom {
  from {
    transform: scale(1.08);
  }
}

.hero__image {
  animation: slow-zoom 2.5s var(--motion-ease) both;
}

.hero__text > * {
  animation: rise var(--motion-duration) var(--motion-ease) both;
}

.hero__text > :nth-child(2) {
  animation-delay: 120ms;
}

.hero__text > :nth-child(3) {
  animation-delay: 240ms;
}

.hero__text > :nth-child(4) {
  animation-delay: 360ms;
}

.hero__text > :nth-child(5) {
  animation-delay: 480ms;
}

.hero__text > :nth-child(6) {
  animation-delay: 600ms;
}

@media (max-width: 37.4375rem) {
  .hero__overlay {
    background: color-mix(in srgb, var(--color-bg-page) 72%, transparent);
  }

  .hero__text {
    align-items: center;
    text-align: center;
  }

  .hero__title {
    align-items: center;
  }

  .hero__buttons,
  .hero__rating,
  .hero .labels {
    justify-content: center;
  }
}
</style>
