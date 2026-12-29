<script setup>
defineProps({
  tone: {
    type: String,
    default: 'subtle',
    validator: (value) => ['subtle', 'success', 'accent'].includes(value),
  },
})
</script>

<template>
  <span class="pill" :class="`pill--${tone}`"><slot /></span>
</template>

<style scoped>
.pill {
  display: inline-block;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}

.pill--subtle {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.pill--success {
  background: var(--color-status-success-soft);
  color: var(--color-status-success);
}

.pill--accent {
  background: var(--color-brand-accent-soft);
  color: var(--color-brand-primary);
}
</style>
