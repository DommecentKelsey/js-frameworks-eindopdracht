<script setup>
import { formatPrice } from '../utils/format'

defineProps({
  amount: { type: Number, required: true },
  period: { type: String, default: '' },
})
</script>

<template>
  <p class="price">
    <span class="price__amount">{{ formatPrice(amount) }}</span>
    <span v-if="period" class="price__period">/ {{ period }}</span>
  </p>
</template>

<style scoped>
.price {
  display: flex;
  align-items: flex-end;
  gap: var(--spacing-xs);
  margin: 0;
  white-space: nowrap;
}

.price__amount {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  line-height: var(--font-line-height-xl);
  color: var(--color-brand-primary);
}

.price__period {
  font-family: var(--font-family-body);
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}
</style>
