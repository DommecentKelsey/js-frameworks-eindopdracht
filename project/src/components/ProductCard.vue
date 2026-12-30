<script setup>
import { RouterLink } from 'vue-router'
import { formatPrice } from '../utils/format'

const props = defineProps({
  product: { type: Object, required: true },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['add-to-cart'])

function imageAlt(index) {
  return `${props.product.name}: koffiezak ${index + 1}`
}
</script>

<template>
  <article class="card">
    <div class="card__visual">
      <ul
        v-if="product.images?.length"
        class="bags"
        :class="product.images.length > 2 ? 'bags--small' : 'bags--large'"
      >
        <li v-for="(src, index) in product.images" :key="index" class="bags__item">
          <img class="bags__image" :src="src" :alt="imageAlt(index)" loading="lazy" />
        </li>
      </ul>
      <span v-else class="card__initials" aria-hidden="true">{{ product.initials }}</span>
    </div>

    <div class="card__content">
      <p class="card__eyebrow">{{ product.category === 'extra' ? 'Extra' : 'Abonnement' }}</p>
      <h3 class="card__title">
        <RouterLink class="card__link" :to="{ name: 'product', params: { id: product.id } }">
          {{ product.name }}
        </RouterLink>
      </h3>
      <p class="card__description">{{ product.description }}</p>

      <div class="card__footer">
        <p class="card__price">
          {{ formatPrice(product.price) }}
          <span v-if="product.category === 'subscription'" class="card__period">/ maand</span>
        </p>
        <button
          class="card__button"
          type="button"
          :disabled="disabled"
          @click="emit('add-to-cart', product)"
        >
          Toevoegen
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: var(--color-bg-surface);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-lg);
  font-family: var(--font-family-body);
  color: var(--color-text-primary);
}

/* Visual */
.card__visual {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 10.625rem;
  background: var(--color-bg-subtle);
}

.bags {
  display: flex;
  gap: var(--spacing-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

.bags__item {
  background: var(--white);
  border-radius: var(--radius-sm);
}

.bags--large .bags__item {
  width: 7rem;
  height: 8.75rem;
}

.bags--small .bags__item {
  width: 4.25rem;
  height: 5.375rem;
}

.bags__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: var(--radius-sm);
}

.card__initials {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 5.25rem;
  height: 5.25rem;
  background: var(--color-bg-surface);
  border-radius: var(--radius-full);
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  line-height: var(--font-line-height-xl);
  color: var(--color-brand-primary);
}

/* Content */
.card__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-lg);
}

.card__eyebrow {
  margin: 0;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-brand-accent);
}

.card__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
}

/* De hele kaart is klikbaar via de titel */
.card__link {
  color: inherit;
  text-decoration: none;
}

.card__link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-lg);
}

.card__link:focus-visible {
  outline: none;
}

.card__link:focus-visible::after {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: calc(-1 * var(--border-width-medium));
}

.card__description {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.card__footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-top: auto;
}

.card__price {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  line-height: var(--font-line-height-xl);
  color: var(--color-brand-primary);
  white-space: nowrap;
}

.card__period {
  font-family: var(--font-family-body);
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.card__button {
  position: relative;
  z-index: 1;
  min-height: var(--layout-touch-min);
  padding: var(--spacing-md) var(--spacing-lg);
  white-space: nowrap;
  background: none;
  border: var(--border-width-medium) solid var(--color-brand-primary);
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-brand-primary);
  cursor: pointer;
}

.card__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .card {
    text-align: center;
  }

  .card__footer {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
