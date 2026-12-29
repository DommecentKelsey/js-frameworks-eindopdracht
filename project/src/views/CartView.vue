<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import CartRow from '../components/CartRow.vue'
import CartSummary from '../components/CartSummary.vue'
import CheckoutForm from '../components/CheckoutForm.vue'
import LabelPill from '../components/LabelPill.vue'
import useCart from '../composables/useCart'
import useProducts from '../composables/useProducts'
import { formatPrice } from '../utils/format'

const FORM_ID = 'checkout-form'

const {
  lines,
  itemCount,
  subtotal,
  discount,
  shippingCost,
  total,
  monthlyTotal,
  remove,
  setQuantity,
  clear,
} = useCart()
const { boxInfo } = useProducts()

const errorCount = ref(0)
const orderedName = ref('')

const heroText = computed(() => {
  const items = `${itemCount.value} ${itemCount.value === 1 ? 'item' : 'items'}`
  const shipping = shippingCost === 0 ? ' · gratis verzending' : ''
  return `${items}${shipping} · pauzeer of zeg op wanneer je wilt`
})

const note = computed(() =>
  monthlyTotal.value > 0
    ? `Daarna ${formatPrice(monthlyTotal.value)} per maand (excl. extra's). Volgende verzending: ${boxInfo.nextShipDate}.`
    : '',
)

function placeOrder(customer) {
  orderedName.value = customer.name
  clear()
}
</script>

<template>
  <div class="cart">
    <section class="hero" aria-labelledby="cart-title">
      <img class="hero__image" src="/afbeeldingen/bonen-band.jpg" alt="" />
      <div class="hero__text container">
        <h1 id="cart-title" class="hero__title">Je mandje</h1>
        <p v-if="lines.length" class="hero__sub">{{ heroText }}</p>
      </div>
    </section>

    <section v-if="orderedName" class="empty container" role="status">
      <h2 class="empty__title">Bedankt, {{ orderedName }}!</h2>
      <p>Je bestelling is geplaatst. Je ontvangt een bevestiging per e-mail.</p>
      <RouterLink class="empty__link" :to="{ name: 'overview' }"
        >Terug naar het overzicht</RouterLink
      >
    </section>

    <section v-else-if="!lines.length" class="empty container">
      <h2 class="empty__title">Je mandje is leeg</h2>
      <p>Kies een box of een extra om te starten.</p>
      <RouterLink class="empty__link" :to="{ name: 'overview', hash: '#shop' }">
        Naar de shop
      </RouterLink>
    </section>

    <div v-else class="content container">
      <div class="content__main">
        <section class="order" aria-labelledby="order-title">
          <h2 id="order-title" class="order__title">Jouw bestelling</h2>
          <ul class="order__list">
            <li v-for="line in lines" :key="line.id" class="order__item">
              <CartRow :item="line" @update-quantity="setQuantity" @remove="remove" />
            </li>
          </ul>
        </section>

        <CheckoutForm
          :form-id="FORM_ID"
          @place-order="placeOrder"
          @error-count="errorCount = $event"
        />
      </div>

      <aside class="content__side">
        <CartSummary
          :subtotal="subtotal"
          :discount="discount"
          discount-label="Korting"
          :shipping-cost="shippingCost"
          :total="total"
          :note="note"
          :form-id="FORM_ID"
          :blocked="errorCount > 0"
        />
        <img class="side__photo" src="/afbeeldingen/pour-over.jpg" alt="" />
        <div class="side__labels">
          <LabelPill tone="success">Fair trade</LabelPill>
          <LabelPill v-if="boxInfo.freeShipping">Gratis verzending</LabelPill>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 12rem;
  overflow: hidden;
  background: var(--color-bg-inverse);
}

.hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-bg-inverse);
  opacity: 0.62;
}

.hero__text {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding-block: var(--spacing-xl);
}

.hero__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-2xl);
  color: var(--color-text-on-dark);
}

.hero__sub {
  margin: 0;
  font-size: var(--font-size-md);
  line-height: var(--font-line-height-md);
  color: var(--color-brand-accent-soft);
}

.container {
  width: 100%;
  max-width: var(--layout-content-max);
  margin-inline: auto;
  padding-inline: var(--spacing-md);
}

.content {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--spacing-lg);
  padding-block: var(--spacing-xl);
}

.content__main,
.content__side {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  min-width: 0;
}

.content__side {
  gap: var(--spacing-md);
}

.order {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: var(--color-bg-surface);
  border-radius: var(--radius-lg);
}

.order__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
  color: var(--color-text-primary);
}

.order__list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.order__item {
  padding-block: var(--spacing-md);
  border-top: var(--border-width-thin) solid var(--color-border-default);
}

.order__item:first-child {
  padding-top: 0;
  border-top: none;
}

.order__item:last-child {
  padding-bottom: 0;
}

.side__photo {
  display: block;
  width: 100%;
  height: 16rem;
  object-fit: cover;
  border-radius: var(--radius-lg);
}

.side__labels {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding-block: var(--spacing-3xl);
  color: var(--color-text-primary);
}

.empty__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
}

.empty p {
  margin: 0;
}

.empty__link {
  color: var(--color-brand-accent);
  font-weight: var(--font-weight-bold);
}

@media (min-width: 37.5rem) {
  .container {
    padding-inline: var(--spacing-xl);
  }

  .hero {
    min-height: 15rem;
  }

  .hero__title {
    font-size: var(--font-size-4xl);
    line-height: var(--font-line-height-3xl, 1.1);
  }

  .order {
    padding: var(--spacing-xl);
  }
}

@media (min-width: 64rem) {
  .container {
    padding-inline: var(--spacing-3xl);
  }

  .content {
    grid-template-columns: minmax(0, 1fr) 28.75rem;
    align-items: start;
    gap: var(--spacing-xl);
    padding-block: var(--spacing-2xl);
  }
}
</style>
