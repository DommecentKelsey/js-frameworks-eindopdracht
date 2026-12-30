<script setup>
import { RouterLink } from 'vue-router'
import { formatPrice } from '../utils/format'

defineProps({
  subtotal: { type: Number, required: true },
  shippingCost: { type: Number, default: 0 },
  total: { type: Number, required: true },
  note: { type: String, default: '' },
  // Id van het formulier dat de knop verstuurt
  formId: { type: String, required: true },
  blocked: { type: Boolean, default: false },
})
</script>

<template>
  <section class="summary" aria-labelledby="summary-title">
    <h2 id="summary-title" class="summary__title">Overzicht</h2>

    <dl class="summary__rows">
      <div class="summary__row">
        <dt>Subtotaal</dt>
        <dd>{{ formatPrice(subtotal) }}</dd>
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

    <p v-if="note" class="summary__note">{{ note }}</p>

    <button class="summary__button" type="submit" :form="formId">Afrekenen</button>
    <p v-if="blocked" class="summary__blocked" role="status">
      Verzenden geblokkeerd tot alle velden kloppen.
    </p>
    <RouterLink class="summary__link" :to="{ name: 'overview', hash: '#shop' }">
      Verder winkelen
    </RouterLink>
  </section>
</template>

<style scoped>
.summary {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: var(--color-bg-inverse);
  border-radius: var(--radius-lg);
  font-family: var(--font-family-body);
  color: var(--color-text-on-dark);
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
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-md);
  line-height: var(--font-line-height-md);
}

.summary__row dd {
  margin: 0;
  white-space: nowrap;
}

.summary__row--total {
  flex-direction: column;
  gap: var(--spacing-xs);
  padding-top: var(--spacing-md);
  border-top: var(--border-width-thin) solid var(--color-footer-bg);
}

.summary__row--total dt {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
}

.summary__row--total dd {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-3xl);
  line-height: var(--font-line-height-2xl);
}

.summary__note,
.summary__blocked {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
}

.summary__blocked {
  text-align: center;
}

.summary__button {
  min-height: var(--layout-touch-min);
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-brand-accent);
  border: none;
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-bg-inverse);
  cursor: pointer;
  transition: transform 200ms;
}

.summary__button:hover {
  transform: translateY(-2px);
}

.summary__link {
  align-self: center;
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: inherit;
}

@media (min-width: 37.5rem) {
  .summary {
    padding: var(--spacing-xl);
  }
}

@media (min-width: 64rem) {
  .summary__row--total dt {
    font-size: var(--font-size-xl);
  }
}

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .summary__title,
  .summary__note {
    text-align: center;
  }

  .summary__row--total {
    align-items: center;
    text-align: center;
  }
}
</style>
