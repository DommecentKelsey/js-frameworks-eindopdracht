<script setup>
import { toRef } from 'vue'
import { RouterLink } from 'vue-router'
import LabelPill from '../LabelPill.vue'
import OptionPicker from '../OptionPicker.vue'
import QuantityStepper from '../QuantityStepper.vue'
import RatingStars from '../RatingStars.vue'
import useBoxConfigurator from '../../composables/useBoxConfigurator'
import useProducts from '../../composables/useProducts'
import { formatPrice } from '../../utils/format'

const props = defineProps({
  roastId: { type: String, required: true },
})

const emit = defineEmits(['select-roast'])

const { grinds, boxInfo, rating, reviewCount, inStock } = useProducts()

const {
  overviewLink,
  subscriptionsLink,
  planId,
  commitmentMonths,
  grind,
  selectedExtras,
  quantity,
  MAX_QUANTITY,
  monthlyPrice,
  monthlyTotal,
  planOptions,
  commitmentOptions,
  roastOptions,
  extraOptions,
  stockText,
  lowStockText,
  added,
  selectPlan,
  addToCart,
} = useBoxConfigurator(toRef(props, 'roastId'))
</script>

<template>
  <div class="info">
    <nav class="breadcrumb" aria-label="Kruimelpad">
      <ol class="breadcrumb__list">
        <li><RouterLink :to="overviewLink">Shop</RouterLink></li>
        <li>
          <RouterLink :to="subscriptionsLink">Abonnementen</RouterLink>
        </li>
        <li aria-current="page">Roast Roulette Box</li>
      </ol>
    </nav>

    <ul class="labels">
      <li><LabelPill tone="success">Fair trade</LabelPill></li>
      <li><LabelPill tone="accent">Verse roosting</LabelPill></li>
      <li v-if="boxInfo.freeShipping"><LabelPill>Gratis verzending</LabelPill></li>
      <li v-if="inStock"><LabelPill tone="success">Op voorraad</LabelPill></li>
    </ul>

    <h1 id="product-title" class="info__title">{{ boxInfo.name }}</h1>
    <p class="info__tagline">{{ boxInfo.tagline }}</p>
    <p class="info__reference">{{ boxInfo.reference }}</p>
    <RatingStars :score="rating" :review-count="reviewCount" />

    <p class="price">
      <span class="price__amount">{{ formatPrice(monthlyPrice) }}</span>
      <span class="price__period">/ maand</span>
    </p>
    <p class="info__description">{{ boxInfo.description }}</p>

    <OptionPicker
      legend="Kies je box"
      :options="planOptions"
      :model-value="planId"
      @update:model-value="selectPlan"
    />
    <OptionPicker v-model="commitmentMonths" legend="Looptijd" :options="commitmentOptions" />
    <OptionPicker v-model="grind" legend="Maling" :options="grinds" />
    <div class="roast-picker">
      <OptionPicker
        legend="Roostgraad"
        :options="roastOptions"
        :model-value="roastId"
        @update:model-value="emit('select-roast', $event)"
      />
      <p class="info__note">{{ stockText }}</p>
      <p v-if="lowStockText" class="info__note info__note--low">Bijna op! {{ lowStockText }}</p>
    </div>
    <OptionPicker
      v-model="selectedExtras"
      legend="Extra's (optioneel)"
      :options="extraOptions"
      multiple
    />

    <div class="action">
      <div class="action__summary">
        <QuantityStepper v-model="quantity" :max="MAX_QUANTITY" />
        <p class="action__total">
          <span class="action__total-label">Totaal</span>
          {{ formatPrice(monthlyTotal) }} / maand
        </p>
      </div>
      <button class="action__button" type="button" :disabled="!inStock" @click="addToCart">
        {{ added ? 'Toegevoegd aan je mandje ✓' : 'Voeg toe aan winkelmandje' }}
      </button>
      <p class="info__note" role="status">
        <template v-if="!inStock">Deze box is momenteel niet beschikbaar.</template>
        <template v-else-if="added">
          Bekijk je <RouterLink :to="{ name: 'cart' }">winkelmandje</RouterLink>.
        </template>
        <template v-else>
          Volgende verzending: {{ boxInfo.nextShipDate }}
          <template v-if="boxInfo.freeShipping">
            · gratis verzending in {{ boxInfo.shippingDays }} dagen
          </template>
        </template>
      </p>
    </div>

    <ul class="tags">
      <li v-for="tag in boxInfo.tags" :key="tag" class="tag">#{{ tag }}</li>
    </ul>
  </div>
</template>

<style scoped>
.info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-lg);
  min-width: 0;
}

.info > fieldset,
.info > .roast-picker,
.info > .action {
  width: 100%;
}

.breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.breadcrumb__list li + li::before {
  content: '/';
  margin-right: var(--spacing-sm);
}

.breadcrumb__list a {
  color: inherit;
}

.labels {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

.info__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: clamp(var(--font-size-3xl), 5vw, calc(var(--font-size-4xl) * 1.07));
  font-weight: var(--font-weight-regular);
  line-height: 1.07;
  color: var(--color-text-primary);
}

.info__tagline {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-style: italic;
  line-height: var(--font-line-height-xl);
  color: var(--color-brand-accent);
}

.info__reference {
  margin: 0;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-text-secondary);
}

.info__description {
  margin: 0;
  font-size: var(--font-size-lg);
  line-height: var(--font-line-height-lg);
  color: var(--color-text-secondary);
}

.info__note {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.roast-picker {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.price {
  display: flex;
  align-items: flex-end;
  gap: var(--spacing-sm);
  margin: 0;
}

.price__amount {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-4xl);
  line-height: 1.15;
  color: var(--color-brand-primary);
}

.price__period {
  padding-bottom: var(--spacing-sm);
  color: var(--color-text-secondary);
}

.action {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.info__note--low {
  font-weight: var(--font-weight-bold);
  color: var(--color-brand-accent);
}

/* Mobiel en tablet: aantal en totaal in een eigen blok boven de knop */
.action__summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-md);
}

.action__total {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin: 0 0 0 auto;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
  white-space: nowrap;
  color: var(--color-brand-primary);
}

.action__total-label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

@media (max-width: 63.9375rem) {
  .action {
    gap: var(--spacing-md);
    padding: var(--spacing-md);
    background: var(--color-bg-subtle);
    border-radius: var(--radius-lg);
  }

  .action .action__button {
    background: var(--color-brand-accent);
    color: var(--color-bg-inverse);
  }

  .action .info__note {
    text-align: center;
  }
}

@media (min-width: 64rem) {
  .action__summary {
    display: none;
  }
}

.action__button {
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
  transition: transform 200ms var(--motion-ease);
}

.action__button:hover:not(:disabled) {
  transform: translateY(-2px);
}

.action__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

.tag {
  padding: var(--spacing-xs) var(--spacing-md);
  background: var(--color-brand-accent-soft);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-brand-primary);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(var(--spacing-lg));
  }
}

.info {
  animation: rise var(--motion-duration) var(--motion-ease) both;
  animation-delay: 150ms;
}

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .info {
    align-items: center;
    text-align: center;
  }

  .breadcrumb__list,
  .labels,
  .price,
  .tags {
    justify-content: center;
  }
}
</style>
