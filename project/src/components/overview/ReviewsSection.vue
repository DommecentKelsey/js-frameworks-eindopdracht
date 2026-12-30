<script setup>
import ReviewCard from '../ReviewCard.vue'
import vReveal from '../../directives/reveal'

defineProps({
  reviews: { type: Array, required: true },
})
</script>

<template>
  <section class="reviews" aria-labelledby="reviews-title">
    <div class="container">
      <h2 id="reviews-title" class="section-title section-title--medium">Wat abonnees zeggen</h2>
      <ul class="reviews__row">
        <li v-for="(review, index) in reviews" :key="review.text" v-reveal="index * 150">
          <ReviewCard :score="review.score" :text="review.text" :user="review.user" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.reviews {
  padding-block: var(--section-space);
  background: var(--color-bg-subtle);
}

.reviews__row {
  display: grid;
  gap: var(--spacing-xl);
  margin: var(--spacing-xl) 0 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 37.5rem) {
  .reviews__row {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 63.9375rem) {
  .reviews .section-title {
    text-align: center;
  }
}
</style>
