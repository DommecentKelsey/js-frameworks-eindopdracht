<script setup>
import RatingStars from './RatingStars.vue'

defineProps({
  score: { type: Number, required: true },
  text: { type: String, required: true },
  user: { type: String, required: true },
})
</script>

<template>
  <figure class="review">
    <RatingStars :score="score" :show-score="false" />
    <blockquote class="review__quote">“{{ text }}”</blockquote>
    <figcaption class="review__user">{{ user }}</figcaption>
  </figure>
</template>

<style scoped>
.review {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
  height: 100%;
  margin: 0;
  padding: var(--spacing-xl);
  background: var(--color-bg-surface);
  border-radius: var(--radius-lg);
}

.review__quote {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: calc(var(--font-size-2xl) * 1.3);
  line-height: 1.22;
  color: var(--color-text-primary);
}

.review__user {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-text-secondary);
}

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .review {
    align-items: center;
    text-align: center;
  }
}
</style>
