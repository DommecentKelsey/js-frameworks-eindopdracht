<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import CartRow from '../components/CartRow.vue'
import CartSummary from '../components/CartSummary.vue'
import CheckoutForm from '../components/CheckoutForm.vue'
import LabelPill from '../components/LabelPill.vue'
import PageHero from '../components/PageHero.vue'
import useCart from '../composables/useCart'
import useProducts from '../composables/useProducts'
import { formatPrice } from '../utils/format'

const FORM_ID = 'checkout-form'

const {
  lines,
  itemCount,
  subtotal,
  firstPayment,
  shippingCost,
  total,
  monthlyTotal,
  remove,
  setQuantity,
  clear,
} = useCart()
const { boxInfo } = useProducts()

const errorCount = ref(0)
// Bewaart de bestelling voor de bevestiging, want het mandje wordt na het bestellen geleegd
const order = ref(null)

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
  // Dubbel klikken plaatst maar één bestelling
  if (order.value) return
  order.value = {
    name: customer.name,
    email: customer.email,
    lines: lines.value.map((line) => ({ ...line })),
    shippingCost,
    total: total.value,
  }
  clear()
}
</script>

<template>
  <div class="cart">
    <PageHero title="Je mandje" :subtitle="lines.length ? heroText : ''" title-id="cart-title" />

    <section v-if="order" class="confirmation container" role="status" aria-labelledby="order-done">
      <h2 id="order-done" class="empty__title">Bedankt, {{ order.name }}!</h2>
      <p>Je bestelling is geplaatst. We sturen een bevestiging naar {{ order.email }}.</p>
      <ul class="confirmation__lines">
        <li v-for="line in order.lines" :key="line.id" class="confirmation__line">
          <span>
            {{ line.quantity }} × {{ line.name }}
            <small class="confirmation__details">{{ line.details }}</small>
          </span>
          <span>{{ formatPrice(firstPayment(line)) }}</span>
        </li>
        <li class="confirmation__line">
          <span>Verzending</span>
          <span>{{ order.shippingCost === 0 ? 'Gratis' : formatPrice(order.shippingCost) }}</span>
        </li>
        <li class="confirmation__line confirmation__line--total">
          <span>Betaald (eerste maand)</span>
          <span>{{ formatPrice(order.total) }}</span>
        </li>
      </ul>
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

.confirmation {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding-block: var(--spacing-3xl);
  color: var(--color-text-primary);
}

.confirmation p {
  margin: 0;
}

@media (max-width: 37.4375rem) {
  .confirmation > h2,
  .confirmation > p {
    width: 100%;
    text-align: center;
  }

  .confirmation > a {
    align-self: center;
  }
}

.confirmation__lines {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  width: 100%;
  max-width: 35rem;
  margin: 0;
  padding: var(--spacing-lg);
  background: var(--color-bg-surface);
  border-radius: var(--radius-lg);
  list-style: none;
}

.confirmation__line {
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-md);
}

.confirmation__details {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.confirmation__line--total {
  padding-top: var(--spacing-sm);
  border-top: var(--border-width-thin) solid var(--color-border-default);
  font-weight: var(--font-weight-bold);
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

  .order {
    padding: var(--spacing-xl);
  }

  .content {
    grid-template-columns: minmax(0, 1fr) 21.25rem;
    align-items: start;
    gap: var(--spacing-lg);
    padding-block: var(--spacing-xl);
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

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .side__labels {
    justify-content: center;
  }
}
</style>
