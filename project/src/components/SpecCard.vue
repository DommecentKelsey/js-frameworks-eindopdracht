<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  // Gekleurde variant (caramel, green of sand) zoals op de detailpagina
  tone: {
    type: String,
    default: '',
    validator: (value) => ['', 'caramel', 'green', 'sand'].includes(value),
  },
})
</script>

<template>
  <dl class="spec-card" :class="tone && `spec-card--${tone}`">
    <dt class="spec-card__label">{{ label }}</dt>
    <dd class="spec-card__value">{{ value }}</dd>
  </dl>
</template>

<style scoped>
.spec-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  margin: 0;
  padding: var(--spacing-lg);
  background: var(--color-bg-subtle);
  border-radius: var(--radius-lg);
  font-family: var(--font-family-body);
}

.spec-card__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-brand-accent);
}

.spec-card__value {
  margin: 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
  color: var(--color-text-primary);
}

.spec-card--caramel {
  background: var(--color-card-caramel);
}

.spec-card--green {
  background: var(--color-card-green);
}

.spec-card--sand {
  background: var(--color-card-sand);
}

.spec-card--caramel .spec-card__label,
.spec-card--green .spec-card__label,
.spec-card--sand .spec-card__label {
  color: var(--color-text-secondary);
}

.spec-card--caramel .spec-card__value,
.spec-card--green .spec-card__value,
.spec-card--sand .spec-card__value {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
}

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .spec-card {
    text-align: center;
  }
}
</style>
