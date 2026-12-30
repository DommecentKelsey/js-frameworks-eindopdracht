<script setup>
import vReveal from '../../directives/reveal'

defineProps({
  commitments: { type: Array, required: true },
})

const commitmentTones = ['caramel', 'green', 'sand', 'caramel']
</script>

<template>
  <div class="commitments">
    <h3 class="commitments__title">Looptijd en korting</h3>
    <p class="body-text">Hoe langer je je vastlegt, hoe meer korting je krijgt op je maandprijs.</p>
    <ul class="commitments__row">
      <li
        v-for="(commitment, index) in commitments"
        :key="commitment.months"
        v-reveal="index * 100"
        class="commitment"
        :class="`commitment--${commitmentTones[index]}`"
      >
        <p class="commitment__label">{{ commitment.label.toUpperCase() }}</p>
        <p class="commitment__discount">{{ commitment.discountPercent }}% korting</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.commitments {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-top: var(--spacing-3xl);
}

.commitments__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
}

.commitments__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.commitment {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-xs);
  min-height: 7.5rem;
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
}

.commitment--caramel {
  background: var(--color-card-caramel);
}

.commitment--green {
  background: var(--color-card-green);
}

.commitment--sand {
  background: var(--color-card-sand);
}

.commitment__label {
  margin: 0;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-text-secondary);
}

.commitment__discount {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-xl);
  line-height: var(--font-line-height-lg);
  color: var(--color-brand-primary);
}

@media (min-width: 37.5rem) {
  .commitments__row {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 64rem) {
  .commitment__discount {
    font-size: var(--font-size-2xl);
    line-height: var(--font-line-height-xl);
  }
}

@media (max-width: 63.9375rem) {
  .commitments {
    text-align: center;
  }

  .commitment {
    align-items: center;
  }
}

@media (min-width: 37.5rem) {
  .commitment {
    padding: var(--spacing-lg);
  }
}

.commitment:hover {
  translate: 0 calc(-1 * var(--spacing-xs));
}
</style>
