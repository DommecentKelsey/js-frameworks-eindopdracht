<script setup>
import { formatPrice } from '../utils/format'

defineProps({
  firstMonth: { type: Number, required: true },
  shippingCost: { type: Number, default: 0 },
  total: { type: Number, required: true },
  commitmentText: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['checkout'])
</script>

<template>
  <section class="summary" aria-labelledby="summary-title">
    <h2 id="summary-title" class="summary__title">Overzicht</h2>

    <dl class="summary__rows">
      <div class="summary__row">
        <dt>Eerste maand</dt>
        <dd>{{ formatPrice(firstMonth) }}</dd>
      </div>
      <div class="summary__row">
        <dt>Verzending</dt>
        <dd>{{ shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost) }}</dd>
      </div>
      <div class="summary__row summary__row--total">
        <dt>Nu te betalen (eerste maand)</dt>
        <dd>{{ formatPrice(total) }}</dd>
      </div>
    </dl>

    <p v-if="commitmentText" class="summary__note">{{ commitmentText }}</p>

    <button class="summary__button" type="button" :disabled="disabled" @click="emit('checkout')">
      Naar afrekenen
    </button>
  </section>
</template>

<style scoped>
.summary {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: var(--color-bg-surface);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-lg);
  font-family: var(--font-family-body);
  color: var(--color-text-primary);
}

.summary__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
}

.summary__rows {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin: 0;
}

.summary__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  font-size: var(--font-size-md);
  line-height: var(--font-line-height-md);
}

.summary__row dd {
  margin: 0;
}

.summary__row--total {
  padding-top: var(--spacing-md);
  border-top: var(--border-width-thin) solid var(--color-border-default);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
}

.summary__note {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.summary__button {
  min-height: var(--layout-touch-min);
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-brand-primary);
  border: none;
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-inverse);
  cursor: pointer;
}

.summary__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.summary__button:focus-visible {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}
</style>
