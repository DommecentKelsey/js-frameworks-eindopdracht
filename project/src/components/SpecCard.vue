<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
})
</script>

<template>
  <dl class="spec-card">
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
</style>
