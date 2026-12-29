<script setup>
import { computed } from 'vue'

const props = defineProps({
  score: { type: Number, required: true },
  reviewCount: { type: Number, default: null },
  showScore: { type: Boolean, default: true },
})

const MAX_SCORE = 5
const STAR_POINTS =
  '8 0.8 10.2 5.4 15.2 6.1 11.6 9.6 12.5 14.6 8 12.2 3.5 14.6 4.4 9.6 0.8 6.1 5.8 5.4'

const filledWidth = computed(() => `${(Math.min(props.score, MAX_SCORE) / MAX_SCORE) * 100}%`)
const formattedScore = computed(() => props.score.toLocaleString('nl-BE'))
const formattedCount = computed(() => props.reviewCount?.toLocaleString('nl-BE'))
</script>

<template>
  <div class="rating">
    <span class="rating__stars" role="img" :aria-label="`${formattedScore} van 5 sterren`">
      <span class="stars stars--empty">
        <svg v-for="n in MAX_SCORE" :key="n" class="stars__icon" viewBox="0 0 16 16">
          <polygon :points="STAR_POINTS" />
        </svg>
      </span>
      <span class="stars stars--filled" :style="{ width: filledWidth }">
        <svg v-for="n in MAX_SCORE" :key="n" class="stars__icon" viewBox="0 0 16 16">
          <polygon :points="STAR_POINTS" />
        </svg>
      </span>
    </span>
    <span v-if="showScore" class="rating__score">{{ formattedScore }}</span>
    <span v-if="reviewCount !== null" class="rating__count">
      ({{ formattedCount }} beoordelingen)
    </span>
  </div>
</template>

<style scoped>
.rating {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-family: var(--font-family-body);
}

.rating__stars {
  position: relative;
  display: block;
  width: 5.5rem;
  height: 1rem;
}

.stars {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  gap: 2px;
  height: 100%;
  overflow: hidden;
}

.stars--empty {
  width: 100%;
  fill: var(--color-border-default);
}

.stars--filled {
  fill: var(--color-rating-star);
}

.stars__icon {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
}

.rating__score {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-primary);
}

.rating__count {
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}
</style>
