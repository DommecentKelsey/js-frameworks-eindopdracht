<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import LabelPill from '../components/LabelPill.vue'
import OptionPicker from '../components/OptionPicker.vue'
import QuantityStepper from '../components/QuantityStepper.vue'
import RatingStars from '../components/RatingStars.vue'
import ReviewCard from '../components/ReviewCard.vue'
import SpecCard from '../components/SpecCard.vue'
import useCart from '../composables/useCart'
import useProducts from '../composables/useProducts'
import vReveal from '../directives/reveal'
import { formatPrice } from '../utils/format'

const subscriptionsLink = { name: 'overview', query: { categorie: 'abonnementen' }, hash: '#shop' }
const BOX_IMAGE = '/afbeeldingen/unboxing.jpg'
const BOX_IMAGE_ALT = 'Open koffiebox met twee zakken koffie, proefkaartjes en koffiebonen'
const ADDED_MESSAGE_MS = 2500

const route = useRoute()
const router = useRouter()

// Kwam je van het overzicht? Dan open je het met dezelfde filters terug
const previousPath = router.options.history.state.back
const overviewLink =
  typeof previousPath === 'string' && router.resolve(previousPath).name === 'overview'
    ? previousPath
    : { name: 'overview', hash: '#shop' }
const {
  products,
  roasts,
  commitments,
  grinds,
  boxInfo,
  specifications,
  highlightCards,
  reviews,
  rating,
  reviewCount,
  inStock,
  findProduct,
} = useProducts()
const { add } = useCart()

const subscriptions = products.filter((product) => product.category === 'subscription')
const extras = products.filter((product) => product.category === 'extra')

/* ---------- Keuzes ---------- */

// De box staat in de url (/product/two); een extra als url kiest de eerste box
const planId = computed(() => {
  const product = findProduct(route.params.id)
  return product?.category === 'subscription' ? product.id : subscriptions[0].id
})
const plan = computed(() => findProduct(planId.value))

const commitmentMonths = ref(commitments[0].months)
const grind = ref(grinds.find((option) => option.value === 'Filter').value)
const roastId = ref(roasts.find((roast) => roast.id === 'medium').id)
const selectedExtras = ref([])

// Komt iemand via een extra binnen, dan staat die al aangevinkt
watch(
  () => route.params.id,
  (id) => {
    if (extras.some((extra) => extra.id === id) && !selectedExtras.value.includes(id)) {
      selectedExtras.value.push(id)
    }
  },
  { immediate: true },
)

const commitment = computed(() =>
  commitments.find((option) => option.months === commitmentMonths.value),
)
const roast = computed(() => roasts.find((option) => option.id === roastId.value))
const grindLabel = computed(() => grinds.find((option) => option.value === grind.value).label)

function discountedPrice(price) {
  return Math.round(price * (100 - commitment.value.discountPercent)) / 100
}

const monthlyPrice = computed(() => discountedPrice(plan.value.price))

const MAX_QUANTITY = 10
const quantity = ref(1)
const monthlyTotal = computed(() => Math.round(monthlyPrice.value * quantity.value * 100) / 100)

const planOptions = computed(() =>
  subscriptions.map((subscription) => ({
    value: subscription.id,
    label: subscription.name,
    sub: `${formatPrice(discountedPrice(subscription.price))} / maand`,
  })),
)
const commitmentOptions = commitments.map((option) => ({
  value: option.months,
  label: option.title,
  sub: option.discountPercent ? `${option.discountPercent}% korting` : '',
}))
const roastOptions = roasts.map((option) => ({
  value: option.id,
  label: option.name,
  sub: option.stock === 0 ? 'Uitverkocht' : option.notes,
  disabled: option.stock === 0,
}))
const extraOptions = extras.map((extra) => ({
  value: extra.id,
  label: extra.name,
  sub: formatPrice(extra.price),
}))

const LOW_STOCK_LIMIT = 100
const lowStockText = roasts
  .filter((item) => item.stock > 0 && item.stock < LOW_STOCK_LIMIT)
  .map((item) => `${item.name}: nog maar ${item.stock} zakken`)
  .join(' · ')
const stockText = `Voorraad: ${roasts.map((item) => `${item.name} ${item.stock} zakken`).join(' · ')}`

function selectPlan(id) {
  router.replace({ name: 'product', params: { id }, query: route.query, hash: route.hash })
}

/* ---------- Galerij ---------- */

// Eerst de boxfoto; kies je een roostergraad of een miniatuur, dan toont de grote foto die zak
const showBag = ref(false)

const mainImage = computed(() =>
  showBag.value
    ? { src: roast.value.image, alt: `Zak ${roast.value.name.toLowerCase()} gerooste koffie` }
    : { src: BOX_IMAGE, alt: BOX_IMAGE_ALT },
)

function selectRoast(id) {
  roastId.value = id
  showBag.value = true
}

/* ---------- Toevoegen aan het mandje ---------- */

const added = ref(false)
let addedTimer = null

function addToCart() {
  const { title, discountPercent } = commitment.value
  const commitmentText = discountPercent ? `Looptijd ${title}, ${discountPercent}% korting` : title
  const details = [roast.value.name, grindLabel.value, commitmentText].join(' · ')
  const boxLine = {
    ...plan.value,
    discountPercent: commitment.value.discountPercent,
    images: [roast.value.image],
  }
  for (let count = 0; count < quantity.value; count++) add(boxLine, details)
  selectedExtras.value.forEach((id) => add(findProduct(id)))

  added.value = true
  clearTimeout(addedTimer)
  addedTimer = setTimeout(() => {
    added.value = false
  }, ADDED_MESSAGE_MS)
}

onBeforeUnmount(() => clearTimeout(addedTimer))
</script>

<template>
  <div class="detail">
    <section class="product container" aria-labelledby="product-title">
      <div class="gallery">
        <div class="gallery__main" :class="{ 'gallery__main--bag': showBag }">
          <img :src="mainImage.src" :alt="mainImage.alt" width="1200" height="1040" />
        </div>
        <ul class="gallery__thumbs">
          <li v-for="item in roasts" :key="item.id">
            <button
              class="thumb"
              :class="{ 'thumb--active': item.id === roastId }"
              type="button"
              :aria-pressed="item.id === roastId"
              :aria-label="`Toon zak ${item.name.toLowerCase()}`"
              @click="selectRoast(item.id)"
            >
              <img :src="item.image" alt="" loading="lazy" width="600" height="750" />
            </button>
          </li>
        </ul>
      </div>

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
            @update:model-value="selectRoast"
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
    </section>

    <section v-reveal class="block" aria-labelledby="specs-title">
      <div class="container">
        <h2 id="specs-title" class="block__title">Op de zak</h2>
        <ul class="cards">
          <li v-for="spec in specifications" :key="spec.label">
            <SpecCard :label="spec.label" :value="spec.value" :tone="spec.tone" />
          </li>
        </ul>
      </div>
    </section>

    <section v-reveal class="block block--compact" aria-labelledby="why-title">
      <div class="container">
        <h2 id="why-title" class="block__title">Waarom Roast Roulette</h2>
        <ul class="cards cards--four">
          <li v-for="card in highlightCards" :key="card.label">
            <SpecCard :label="card.label" :value="card.value" :tone="card.tone" />
          </li>
        </ul>
      </div>
    </section>

    <section class="band" aria-labelledby="band-title">
      <img
        class="band__image"
        src="/afbeeldingen/hero.jpg"
        alt=""
        loading="lazy"
        width="1536"
        height="864"
      />
      <div class="band__overlay"></div>
      <div v-reveal class="band__content">
        <h2 id="band-title" class="band__title">Elke maand een nieuwe herkomst.</h2>
        <p class="band__text">Met proefnotities, het verhaal van de producent en brewtips.</p>
      </div>
    </section>

    <section class="reviews" aria-labelledby="reviews-title">
      <div class="container">
        <h2 id="reviews-title" class="block__title">Wat abonnees zeggen</h2>
        <ul class="reviews__row">
          <li v-for="(review, index) in reviews" :key="review.text" v-reveal="index * 150">
            <ReviewCard :score="review.score" :text="review.text" :user="review.user" />
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail {
  --page-padding: var(--spacing-md);
  --section-space: var(--spacing-2xl);
  --motion-duration: 700ms;
  --motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

@media (min-width: 37.5rem) {
  .detail {
    --page-padding: var(--spacing-xl);
  }
}

@media (min-width: 64rem) {
  .detail {
    --page-padding: var(--spacing-3xl);
    --section-space: var(--spacing-3xl);
  }
}

.container {
  width: min(100% - 2 * var(--page-padding), var(--layout-content-max));
  margin-inline: auto;
}

/* ---------- Product ---------- */

.product {
  display: grid;
  gap: var(--spacing-xl);
  padding-block: var(--spacing-xl);
}

@media (min-width: 37.5rem) {
  .product {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
}

@media (min-width: 64rem) {
  .product {
    grid-template-columns: 37.5rem 1fr;
    gap: var(--spacing-2xl);
    padding-block: var(--spacing-2xl);
  }
}

.gallery {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  min-width: 0;
}

@media (min-width: 37.5rem) {
  .gallery {
    position: sticky;
    top: var(--spacing-lg);
    align-self: start;
  }
}

.gallery__main {
  aspect-ratio: 600 / 520;
  overflow: hidden;
  background: var(--white);
  border-radius: var(--radius-lg);
}

.gallery__main img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery__main--bag img {
  object-fit: contain;
}

.gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.thumb {
  display: block;
  width: 100%;
  aspect-ratio: 189 / 140;
  padding: 0;
  overflow: hidden;
  background: var(--white);
  border: var(--border-width-thick) solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: transform 200ms var(--motion-ease);
}

.thumb:hover {
  transform: translateY(calc(-1 * var(--spacing-xs)));
}

.thumb--active {
  border-color: var(--color-brand-accent);
}

.thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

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

/* ---------- Specificaties en highlights ---------- */

.block {
  padding-block: var(--section-space);
}

.block--compact {
  padding-block: var(--spacing-xl);
}

.block__title {
  margin: 0 0 var(--spacing-xl);
  font-family: var(--font-family-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-2xl);
  color: var(--color-text-primary);
}

.cards {
  display: grid;
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.cards > li {
  display: flex;
}

.cards > li > * {
  flex: 1;
  min-width: 0;
}

@media (min-width: 37.5rem) {
  .cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .cards--four {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cards > li > * {
    overflow-wrap: break-word;
  }
}

@media (min-width: 64rem) {
  .cards--four {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* ---------- Band ---------- */

.band {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 22.5rem;
  overflow: hidden;
  text-align: center;
}

.band__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.band__overlay {
  position: absolute;
  inset: 0;
  background: var(--color-bg-inverse);
  opacity: 0.5;
}

.band__content {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-2xl) var(--page-padding);
  color: var(--color-text-on-dark);
}

.band__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: clamp(var(--font-size-3xl), 5vw, var(--font-size-4xl));
  font-weight: var(--font-weight-regular);
  line-height: 1.15;
}

.band__text {
  margin: 0;
  font-size: var(--font-size-lg);
  line-height: var(--font-line-height-lg);
}

/* ---------- Reviews ---------- */

.reviews {
  padding-block: var(--section-space);
  background: var(--color-bg-subtle);
}

.reviews__row {
  display: grid;
  gap: var(--spacing-xl);
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 37.5rem) {
  .reviews__row {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ---------- Animaties ---------- */

.reveal {
  opacity: 0;
  transform: translateY(var(--spacing-lg));
  transition:
    opacity var(--motion-duration) var(--motion-ease) var(--reveal-delay),
    transform var(--motion-duration) var(--motion-ease) var(--reveal-delay);
}

.reveal.is-revealed {
  opacity: 1;
  transform: none;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(var(--spacing-lg));
  }
}

.gallery,
.info {
  animation: rise var(--motion-duration) var(--motion-ease) both;
}

.info {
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

  .block__title {
    text-align: center;
  }
}
</style>
