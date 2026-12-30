<script setup>
import vReveal from '../../directives/reveal'

defineProps({
  highlights: { type: Array, required: true },
})
</script>

<template>
  <section class="trust" aria-label="Waarom Roast Roulette">
    <ul class="container trust__list">
      <li
        v-for="(highlight, index) in highlights"
        :key="highlight.title"
        v-reveal="index * 100"
        class="trust__item"
      >
        <span class="trust__icon" aria-hidden="true"></span>
        <h3 class="trust__title">{{ highlight.title }}</h3>
        <p class="trust__text">{{ highlight.text }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.trust {
  padding-block: var(--spacing-2xl);
}

.trust__list {
  display: grid;
  gap: var(--spacing-xl);
  margin-block: 0;
  padding: 0;
  list-style: none;
}

.trust__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  text-align: center;
}

.trust__icon {
  position: relative;
  width: 3rem;
  height: 3rem;
  background: var(--color-card-caramel);
  border-radius: var(--radius-full);
}

.trust__icon::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0.875rem;
  height: 0.875rem;
  background: var(--color-brand-accent);
  border-radius: var(--radius-full);
  transform: translate(-50%, -50%);
}

.trust__title {
  margin: 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
}

.trust__text {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

@media (min-width: 37.5rem) {
  .trust__list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 64rem) {
  .trust__list {
    grid-template-columns: repeat(4, 1fr);
  }
}

.trust__item:hover .trust__icon {
  transform: scale(1.15);
}
</style>
