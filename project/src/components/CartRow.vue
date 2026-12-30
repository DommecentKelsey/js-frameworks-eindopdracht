<script setup>
import QuantityStepper from './QuantityStepper.vue'
import useCart from '../composables/useCart'
import { formatPrice } from '../utils/format'

defineProps({
  item: { type: Object, required: true },
})

const emit = defineEmits(['update-quantity', 'remove'])

const { firstPayment } = useCart()
</script>

<template>
  <article class="cart-row" :class="{ 'cart-row--plain': !item.image }">
    <div class="cart-row__photo">
      <img v-if="item.image" class="cart-row__image" :src="item.image" alt="" />
    </div>

    <div class="cart-row__info">
      <h3 class="cart-row__name">{{ item.name }}</h3>
      <p class="cart-row__details">{{ item.details }}</p>
      <button class="cart-row__remove" type="button" @click="emit('remove', item.id)">
        Verwijderen
      </button>
    </div>

    <QuantityStepper
      :model-value="item.quantity"
      @update:model-value="emit('update-quantity', item.id, $event)"
    />

    <p class="cart-row__price">
      <span v-if="item.recurring" class="cart-row__price-label">Eerste maand</span>
      {{ formatPrice(firstPayment(item)) }}
    </p>
  </article>
</template>

<style scoped>
.cart-row {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: var(--spacing-md);
  font-family: var(--font-family-body);
}

.cart-row__photo {
  width: 5rem;
  height: 5rem;
  overflow: hidden;
  background: var(--white);
  border-radius: var(--radius-md);
}

.cart-row__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cart-row__info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  align-items: flex-start;
  min-width: 0;
}

.cart-row__name {
  margin: 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
  color: var(--color-text-primary);
}

.cart-row__details {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.cart-row__remove {
  min-height: var(--layout-touch-min);
  padding: 0;
  background: none;
  border: none;
  font-family: inherit;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-brand-accent);
  cursor: pointer;
}

.cart-row__remove:focus-visible {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

.cart-row__price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin: 0;
  justify-self: end;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
  color: var(--color-brand-primary);
  white-space: nowrap;
}

/* Mobiel: foto en info bovenaan, aantal en prijs eronder */
@media (max-width: 63.9375rem) {
  .cart-row {
    column-gap: var(--spacing-sm);
  }

  .cart-row > :nth-child(3) {
    grid-column: 1;
  }

  .cart-row__price {
    grid-column: 2;
    font-size: var(--font-size-lg);
  }

  /* Zonder foto (extra's) krijgt de info de volle breedte */
  .cart-row--plain .cart-row__photo {
    display: none;
  }

  .cart-row--plain .cart-row__info {
    grid-column: 1 / -1;
  }
}

@media (min-width: 64rem) {
  .cart-row {
    grid-template-columns: auto 1fr auto auto;
    gap: var(--spacing-lg);
  }

  .cart-row__photo {
    width: 6.5rem;
    height: 6.5rem;
  }
}
</style>
