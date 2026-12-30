<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import FilterBar from '../components/FilterBar.vue'
import SortSelect from '../components/SortSelect.vue'
import ResultCount from '../components/ResultCount.vue'
import ProductCard from '../components/ProductCard.vue'
import RatingStars from '../components/RatingStars.vue'
import ReviewCard from '../components/ReviewCard.vue'
import LabelPill from '../components/LabelPill.vue'
import useProducts from '../composables/useProducts'
import useCart from '../composables/useCart'
import { formatPrice } from '../utils/format'
import vReveal from '../directives/reveal'

const route = useRoute()
const router = useRouter()
const {
  products,
  roasts,
  commitments,
  highlights,
  reviews,
  shipping,
  rating,
  reviewCount,
  inStock,
} = useProducts()
const { findProduct, subscriptionDetails } = useProducts()
const { add } = useCart()

const roastTones = ['caramel', 'green', 'sand']
const commitmentTones = ['caramel', 'green', 'sand', 'caramel']

/* ---------- Filteren en sorteren (bron van waarheid: route.query) ---------- */

const CATEGORY_PARAMS = { subscription: 'abonnementen', extra: 'extras' }

const SORT_OPTIONS = [
  { value: 'price-asc', label: 'Prijs laag naar hoog' },
  { value: 'price-desc', label: 'Prijs hoog naar laag' },
  { value: 'name', label: 'Naam A-Z' },
]
const DEFAULT_SORT = SORT_OPTIONS[0].value

const comparators = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name, 'nl'),
}

const priceCeiling = Math.ceil(Math.max(...products.map((product) => product.price)) / 10) * 10

const category = computed(
  () =>
    Object.keys(CATEGORY_PARAMS).find((key) => CATEGORY_PARAMS[key] === route.query.categorie) ??
    'all',
)

const sort = computed(() =>
  SORT_OPTIONS.some((option) => option.value === route.query.sorteer)
    ? route.query.sorteer
    : DEFAULT_SORT,
)

// Ongeldige waarden in de url (bijvoorbeeld ?maxprijs=abc) vallen terug op de standaard
const maxPrice = computed(() => {
  const raw = route.query.maxprijs
  const value = typeof raw === 'string' && raw !== '' ? Number(raw) : NaN
  return Number.isFinite(value) && value >= 0 && value <= priceCeiling ? value : priceCeiling
})

const categoryOptions = computed(() => [
  { value: 'all', label: `Alles (${products.length})` },
  {
    value: 'subscription',
    label: `Abonnementen (${products.filter((product) => product.category === 'subscription').length})`,
  },
  {
    value: 'extra',
    label: `Extra's (${products.filter((product) => product.category === 'extra').length})`,
  },
])

// Abonnementen staan altijd vóór de extra's, daarbinnen geldt de gekozen sortering
const CATEGORY_ORDER = ['subscription', 'extra']

// Nieuwe lijst en kopie vóór het sorteren: de brondata blijft ongewijzigd
const filteredProducts = computed(() => {
  const matches = products.filter(
    (product) =>
      (category.value === 'all' || product.category === category.value) &&
      product.price <= maxPrice.value,
  )
  return [...matches].sort(
    (a, b) =>
      CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) ||
      comparators[sort.value](a, b),
  )
})

const hasActiveFilters = computed(
  () => category.value !== 'all' || maxPrice.value < priceCeiling || sort.value !== DEFAULT_SORT,
)

function updateQuery(changes) {
  const next = {
    categorie: category.value === 'all' ? undefined : CATEGORY_PARAMS[category.value],
    maxprijs: maxPrice.value < priceCeiling ? String(maxPrice.value) : undefined,
    sorteer: sort.value === DEFAULT_SORT ? undefined : sort.value,
    ...changes,
  }
  const query = Object.fromEntries(Object.entries(next).filter(([, value]) => value !== undefined))
  router.replace({ query, hash: route.hash })
}

function selectCategory(value) {
  updateQuery({ categorie: value === 'all' ? undefined : CATEGORY_PARAMS[value] })
}

function setSort(value) {
  updateQuery({ sorteer: value === DEFAULT_SORT ? undefined : value })
}

function setMaxPrice(event) {
  const value = Number(event.target.value)
  updateQuery({ maxprijs: value < priceCeiling ? String(value) : undefined })
}

function resetFilters() {
  router.replace({ query: {}, hash: route.hash })
}

/* ---------- Toevoegen aan het mandje ---------- */

function addToCart(product) {
  add(product)
}

// De plus op een roostergraadkaart voegt "Eén zak" toe met die roostergraad
function addRoast(roast) {
  add(findProduct('one'), subscriptionDetails(roast.name))
}

function pad(number) {
  return String(number).padStart(2, '0')
}
</script>

<template>
  <div class="overview">
    <!-- Hero -->
    <section class="hero" aria-labelledby="hero-title">
      <img
        class="hero__image"
        src="/afbeeldingen/hero.jpg"
        alt=""
        fetchpriority="high"
        width="1536"
        height="864"
      />
      <div class="hero__overlay"></div>
      <div class="container hero__container">
        <div class="hero__text">
          <p class="eyebrow">ELKE MAAND EEN NIEUWE HERKOMST AAN JE DEUR</p>
          <h1 id="hero-title" class="hero__title">
            Elke maand een <em class="hero__title-accent">nieuwe herkomst.</em>
          </h1>
          <p class="lead">
            Verse specialty koffie van kleine boerderijen, elke maand aan je deur. Pauzeer, sla over
            of zeg op wanneer je wilt.
          </p>
          <div class="hero__buttons">
            <RouterLink class="button" :to="{ name: 'overview', hash: '#shop' }">
              Kies je box
            </RouterLink>
            <RouterLink class="button button--outline" :to="{ name: 'overview', hash: '#box' }">
              Hoe het werkt
            </RouterLink>
          </div>
          <div class="hero__rating">
            <RatingStars :score="rating" :review-count="reviewCount" />
            <span v-if="inStock" class="hero__stock">· Op voorraad</span>
          </div>
          <ul class="labels">
            <li><LabelPill tone="success">Fair trade</LabelPill></li>
            <li v-if="shipping.cost === 0">
              <LabelPill>Gratis verzending in {{ shipping.days }} dagen</LabelPill>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Roostergraden -->
    <section class="roasts" aria-labelledby="roasts-title">
      <div class="container roasts__container">
        <div v-reveal class="roasts__intro">
          <p class="eyebrow">ONZE ROASTS</p>
          <h2 id="roasts-title" class="section-title">Drie roasts. Een rustiger tempo.</h2>
          <p class="body-text">
            Licht, medium of donker: elke zak is single origin, fair trade en geroost binnen 7 dagen
            voor verzending.
          </p>
          <RouterLink class="text-link" :to="{ name: 'overview', hash: '#shop' }">
            Bekijk de box <span aria-hidden="true">→</span>
          </RouterLink>
        </div>

        <ul class="roasts__cards">
          <li
            v-for="(roast, index) in roasts"
            :key="roast.id"
            v-reveal="index * 120"
            class="roast"
            :class="`roast--${roastTones[index]}`"
          >
            <div class="roast__image">
              <img
                :src="roast.image"
                :alt="`Zak ${roast.name.toLowerCase()} gerooste koffie`"
                loading="lazy"
                width="600"
                height="750"
              />
            </div>
            <p class="roast__eyebrow">
              No. {{ pad(index + 1) }} · {{ roast.name.toUpperCase() }} GEROOST
            </p>
            <h3 class="roast__name">{{ roast.name }}</h3>
            <p class="roast__notes">{{ roast.notes }}</p>
            <div class="roast__footer">
              <p class="roast__stock">Nog {{ roast.stock }} zakken</p>
              <button
                class="roast__add"
                type="button"
                :aria-label="`Voeg een zak ${roast.name.toLowerCase()} toe aan je mandje`"
                :disabled="!inStock"
                @click="addRoast(roast)"
              >
                +
              </button>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- Ritueel -->
    <section class="split split--ritual" aria-labelledby="ritual-title">
      <img
        class="split__photo"
        src="/afbeeldingen/pour-over.jpg"
        alt="Koffie die door een keramische pour-over houder in een glazen kan druppelt"
        loading="lazy"
        width="960"
        height="1280"
      />
      <div v-reveal class="split__text split__text--green">
        <p class="eyebrow eyebrow--green">HET VERHAAL ACHTER JE KOP</p>
        <h2 id="ritual-title" class="section-title section-title--large">
          Een ritueel om te bewaren.
        </h2>
        <p class="lead">
          In elke box zitten proefnotities, het verhaal van de producent en brewtips. Zo proef je
          niet alleen een nieuwe herkomst, je leert ook de boer erachter kennen.
        </p>
        <a
          class="text-link"
          href="https://nordhavncoffee.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Direct van de boer <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <!-- Band -->
    <section class="band" aria-labelledby="band-title">
      <img
        class="band__image"
        src="/afbeeldingen/bonen-band.jpg"
        alt=""
        loading="lazy"
        width="1280"
        height="960"
      />
      <div class="band__overlay"></div>
      <div v-reveal class="band__content">
        <h2 id="band-title" class="band__title">Geroost op bestelling.</h2>
        <p class="band__text">
          Binnen 7 dagen na het roosten bij je thuis, in een recyclebare brievenbusverpakking.
        </p>
      </div>
    </section>

    <!-- Shop -->
    <section id="shop" class="shop" aria-labelledby="shop-title">
      <div class="container">
        <div v-reveal class="shop__heading">
          <p class="eyebrow">SHOP</p>
          <h2 id="shop-title" class="section-title section-title--large">Kies je box of extra.</h2>
        </div>

        <p v-if="!inStock" class="notice" role="status">De box is momenteel niet beschikbaar.</p>

        <div class="filters">
          <div class="filters__row">
            <div class="filters__category">
              <span class="filters__label">Categorie</span>
              <FilterBar :options="categoryOptions" :selected="category" @select="selectCategory" />
            </div>
            <SortSelect :model-value="sort" :options="SORT_OPTIONS" @update:model-value="setSort" />
          </div>
          <div class="filters__row">
            <div class="price-filter">
              <label class="filters__label" for="max-price">Max. prijs</label>
              <input
                id="max-price"
                class="price-filter__slider"
                type="range"
                min="0"
                :max="priceCeiling"
                step="1"
                :value="maxPrice"
                @input="setMaxPrice"
              />
              <output class="price-filter__value" for="max-price">{{
                formatPrice(maxPrice)
              }}</output>
            </div>
            <ResultCount :count="filteredProducts.length" :total="products.length" />
          </div>
        </div>

        <ul v-if="filteredProducts.length" class="grid">
          <li
            v-for="(product, index) in filteredProducts"
            :key="product.id"
            v-reveal="(index % 3) * 100"
            class="grid__item"
          >
            <ProductCard :product="product" :disabled="!inStock" @add-to-cart="addToCart" />
          </li>
        </ul>
        <div v-else class="empty">
          <p class="empty__text">Geen producten gevonden voor deze filters.</p>
          <button class="button button--outline" type="button" @click="resetFilters">
            Wis filters
          </button>
        </div>
        <p v-if="hasActiveFilters && filteredProducts.length" class="visually-hidden" role="status">
          {{ filteredProducts.length }} van {{ products.length }} producten getoond
        </p>

        <div class="commitments">
          <h3 class="commitments__title">Looptijd en korting</h3>
          <p class="body-text">
            Hoe langer je je vastlegt, hoe meer korting je krijgt op je maandprijs.
          </p>
          <ul class="commitments__row">
            <li
              v-for="(commitment, index) in commitments"
              :key="commitment.months"
              v-reveal="index * 100"
              class="commitment"
              :class="`commitment--${commitmentTones[index]}`"
            >
              <p class="commitment__label">{{ commitment.label.toUpperCase() }}</p>
              <p class="commitment__discount">{{ commitment.discountPercent }}% korting</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Unboxing -->
    <section id="box" class="split split--unboxing" aria-labelledby="unboxing-title">
      <div v-reveal class="split__text split__text--sand">
        <p class="eyebrow">WAT ZIT ER IN DE BOX?</p>
        <h2 id="unboxing-title" class="section-title section-title--large">
          Elke maand een kleine verrassing.
        </h2>
        <ul class="points">
          <li class="point">
            <span class="point__dot" aria-hidden="true"></span>
            <div>
              <h3 class="point__title">Verse koffie</h3>
              <p class="point__text">
                Single origin zakken van 250 g, geroost binnen 7 dagen voor verzending.
              </p>
            </div>
          </li>
          <li class="point">
            <span class="point__dot" aria-hidden="true"></span>
            <div>
              <h3 class="point__title">Proefnotities</h3>
              <p class="point__text">Weet wat je kunt proeven, van floraal tot cacao.</p>
            </div>
          </li>
          <li class="point">
            <span class="point__dot" aria-hidden="true"></span>
            <div>
              <h3 class="point__title">Het verhaal van de producent</h3>
              <p class="point__text">Leer de boerderij en de mensen erachter kennen.</p>
            </div>
          </li>
          <li class="point">
            <span class="point__dot" aria-hidden="true"></span>
            <div>
              <h3 class="point__title">Brewtips</h3>
              <p class="point__text">Zo haal je het beste uit elke herkomst.</p>
            </div>
          </li>
        </ul>
      </div>
      <img
        class="split__photo"
        src="/afbeeldingen/unboxing.jpg"
        alt="Open koffiebox met twee zakken koffie, proefkaartjes en koffiebonen"
        loading="lazy"
        width="1280"
        height="960"
      />
    </section>

    <!-- Vertrouwen -->
    <section class="trust" aria-label="Waarom Roast Roulette">
      <ul class="container trust__list">
        <li
          v-for="(highlight, index) in highlights"
          :key="highlight.title"
          v-reveal="index * 100"
          class="trust__item"
        >
          <span class="trust__icon" aria-hidden="true"></span>
          <h3 class="trust__title">{{ highlight.title }}</h3>
          <p class="trust__text">{{ highlight.text }}</p>
        </li>
      </ul>
    </section>

    <!-- Reviews -->
    <section class="reviews" aria-labelledby="reviews-title">
      <div class="container">
        <h2 id="reviews-title" class="section-title section-title--medium">Wat abonnees zeggen</h2>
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
.overview {
  --page-padding: var(--spacing-md);
  --section-space: var(--spacing-2xl);
}

@media (min-width: 37.5rem) {
  .overview {
    --page-padding: var(--spacing-xl);
  }
}

@media (min-width: 64rem) {
  .overview {
    --page-padding: var(--spacing-3xl);
    --section-space: var(--spacing-3xl);
  }
}

.container {
  width: min(100% - 2 * var(--page-padding), var(--layout-content-max));
  margin-inline: auto;
}

/* ---------- Gedeelde tekststijlen ---------- */

.eyebrow {
  margin: 0;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-brand-accent);
}

.eyebrow--green {
  color: var(--color-status-success);
}

.section-title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: calc(var(--font-size-3xl) * 1.2);
  font-weight: var(--font-weight-regular);
  line-height: 1.125;
  color: var(--color-text-primary);
}

.section-title--large {
  font-size: calc(var(--font-size-3xl) * 1.3);
  line-height: 1.115;
}

.section-title--medium {
  font-size: var(--font-size-3xl);
  line-height: var(--font-line-height-2xl);
}

.lead {
  margin: 0;
  font-size: var(--font-size-lg);
  line-height: var(--font-line-height-lg);
  color: var(--color-text-secondary);
}

.body-text {
  margin: 0;
  color: var(--color-text-secondary);
}

.text-link {
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-brand-primary);
  text-decoration: none;
}

.text-link:hover {
  text-decoration: underline;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: var(--layout-touch-min);
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-brand-primary);
  border: var(--border-width-medium) solid var(--color-brand-primary);
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-inverse);
  text-decoration: none;
  cursor: pointer;
}

.button--outline {
  background: none;
  color: var(--color-brand-primary);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* ---------- Hero ---------- */

.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 45rem;
  overflow: hidden;
}

.hero__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: var(--color-overlay-hero);
}

.hero__container {
  position: relative;
  padding-block: var(--spacing-2xl);
}

.hero__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-lg);
  max-width: 38.75rem;
}

.hero__title {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: clamp(var(--font-size-3xl), 6vw, calc(var(--font-size-4xl) * 1.5));
  font-weight: var(--font-weight-regular);
  line-height: 1.05;
  color: var(--color-text-primary);
}

.hero__title-accent {
  color: var(--color-brand-accent);
}

.hero__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.hero__rating {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-sm);
}

.hero__stock {
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.labels {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* ---------- Roostergraden ---------- */

.roasts {
  padding-block: var(--section-space);
}

.roasts__container {
  display: grid;
  gap: var(--spacing-xl);
}

.roasts__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
}

.roasts__cards {
  display: grid;
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.roast {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
}

.roast--caramel {
  background: var(--color-card-caramel);
}

.roast--green {
  background: var(--color-card-green);
}

.roast--sand {
  background: var(--color-card-sand);
}

.roast__image {
  height: 14.375rem;
  overflow: hidden;
  background: var(--white);
}

.roast__image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.roast__eyebrow {
  margin: 0;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-text-secondary);
}

.roast__name {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
}

.roast__notes {
  margin: 0;
  color: var(--color-text-secondary);
}

.roast__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-top: auto;
}

.roast__stock {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
}

.roast__add {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--layout-touch-min);
  height: var(--layout-touch-min);
  padding: 0;
  background: var(--color-bg-inverse);
  border: none;
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
  color: var(--color-text-on-dark);
  cursor: pointer;
}

.roast__add:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (min-width: 37.5rem) {
  .roasts__cards {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 64rem) {
  .roasts__container {
    grid-template-columns: 21.25rem 1fr;
    gap: var(--spacing-2xl);
  }
}

/* ---------- Tweedelige blokken (ritueel en unboxing) ---------- */

.split {
  display: grid;
}

.split__photo {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 20rem;
  object-fit: cover;
}

.split__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: var(--spacing-lg);
  padding: var(--spacing-2xl) var(--page-padding);
}

.split__text--green {
  background: var(--color-card-green);
}

.split__text--sand {
  background: var(--color-card-sand);
}

@media (min-width: 64rem) {
  .split {
    grid-template-columns: 1fr 1fr;
    min-height: 37.5rem;
  }

  .split--unboxing {
    min-height: 40rem;
  }

  .split__text {
    padding: var(--spacing-3xl);
  }
}

.points {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.point {
  display: flex;
  gap: var(--spacing-md);
}

.point__dot {
  flex-shrink: 0;
  width: 0.75rem;
  height: 0.75rem;
  margin-top: var(--spacing-sm);
  background: var(--color-brand-accent);
  border-radius: var(--radius-full);
}

.point__title {
  margin: 0 0 var(--spacing-xs);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
}

.point__text {
  margin: 0;
  color: var(--color-text-secondary);
}

/* ---------- Band ---------- */

.band {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 21.25rem;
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
  opacity: 0.55;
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

/* ---------- Shop ---------- */

.shop {
  padding-block: var(--section-space);
}

.shop__heading {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xl);
}

.notice {
  margin: 0 0 var(--spacing-lg);
  padding: var(--spacing-md);
  background: var(--color-status-error-soft);
  border-radius: var(--radius-md);
  color: var(--color-status-error);
}

.filters {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  padding: var(--spacing-md);
  background: var(--color-bg-subtle);
  border-radius: var(--radius-lg);
}

.filters__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
}

.filters__category {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-sm);
}

.filters__label {
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.price-filter {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.price-filter__slider {
  flex: 1;
  min-width: 0;
  width: 11.25rem;
  accent-color: var(--color-brand-accent);
}

.price-filter__value {
  min-width: 4.5rem;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.grid {
  display: grid;
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.grid__item {
  min-width: 0;
}

@media (min-width: 37.5rem) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 64rem) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-xl) 0;
}

.empty__text {
  margin: 0;
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

/* ---------- Looptijd en korting ---------- */

.commitments {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-top: var(--spacing-3xl);
}

.commitments__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
}

.commitments__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.commitment {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-xs);
  min-height: 7.5rem;
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
}

.commitment--caramel {
  background: var(--color-card-caramel);
}

.commitment--green {
  background: var(--color-card-green);
}

.commitment--sand {
  background: var(--color-card-sand);
}

.commitment__label {
  margin: 0;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-text-secondary);
}

.commitment__discount {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-xl);
  line-height: var(--font-line-height-lg);
  color: var(--color-brand-primary);
}

@media (min-width: 37.5rem) {
  .commitments__row {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 64rem) {
  .commitment__discount {
    font-size: var(--font-size-2xl);
    line-height: var(--font-line-height-xl);
  }
}

/* ---------- Vertrouwen ---------- */

.trust {
  padding-block: var(--spacing-2xl);
}

.trust__list {
  display: grid;
  gap: var(--spacing-xl);
  margin-block: 0;
  padding: 0;
  list-style: none;
}

.trust__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  text-align: center;
}

.trust__icon {
  position: relative;
  width: 3rem;
  height: 3rem;
  background: var(--color-card-caramel);
  border-radius: var(--radius-full);
}

.trust__icon::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0.875rem;
  height: 0.875rem;
  background: var(--color-brand-accent);
  border-radius: var(--radius-full);
  transform: translate(-50%, -50%);
}

.trust__title {
  margin: 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
}

.trust__text {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

@media (min-width: 37.5rem) {
  .trust__list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 64rem) {
  .trust__list {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* ---------- Reviews ---------- */

.reviews {
  padding-block: var(--section-space);
  background: var(--color-bg-subtle);
}

.reviews__row {
  display: grid;
  gap: var(--spacing-xl);
  margin: var(--spacing-xl) 0 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 37.5rem) {
  .reviews__row {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ---------- Mobiel (onder 600px) ---------- */

@media (max-width: 37.4375rem) {
  .hero__overlay {
    background: color-mix(in srgb, var(--color-bg-page) 72%, transparent);
  }

  .hero__text {
    align-items: center;
    text-align: center;
  }

  .hero__title {
    align-items: center;
  }

  .hero__buttons,
  .hero__rating,
  .hero .labels {
    justify-content: center;
  }

  .section-title,
  .section-title--large,
  .section-title--medium {
    font-size: calc(var(--font-size-3xl) * 0.8);
    line-height: 1.125;
  }
}

/* ---------- Mobiel en tablet (onder 1024px): alles gecentreerd ---------- */

@media (max-width: 63.9375rem) {
  .roasts__intro,
  .split__text,
  .empty {
    align-items: center;
    text-align: center;
  }

  .roast,
  .shop__heading,
  .commitments,
  .reviews .section-title {
    text-align: center;
  }

  .roast__footer {
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--spacing-md);
  }

  .filters__row,
  .filters__category,
  .price-filter {
    flex-wrap: wrap;
    justify-content: center;
  }

  .commitment {
    align-items: center;
  }

  .point {
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-sm);
    text-align: center;
  }

  .point__dot {
    margin-top: 0;
  }
}

@media (min-width: 37.5rem) {
  .filters {
    padding: var(--spacing-lg);
  }

  .commitment {
    padding: var(--spacing-lg);
  }
}

/* ---------- Animaties ---------- */

.overview {
  --motion-duration: 700ms;
  --motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* Verschijnen bij scrollen (v-reveal) */
.reveal {
  opacity: 0;
  transform: translateY(var(--spacing-lg));
  transition:
    opacity var(--motion-duration) var(--motion-ease) var(--reveal-delay),
    transform var(--motion-duration) var(--motion-ease) var(--reveal-delay),
    translate 250ms var(--motion-ease);
}

.reveal.is-revealed {
  opacity: 1;
  transform: none;
}

/* Hero: tekst schuift na elkaar naar boven, foto zoomt traag in */
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(var(--spacing-lg));
  }
}

@keyframes slow-zoom {
  from {
    transform: scale(1.08);
  }
}

.hero__image {
  animation: slow-zoom 2.5s var(--motion-ease) both;
}

.hero__text > * {
  animation: rise var(--motion-duration) var(--motion-ease) both;
}

.hero__text > :nth-child(2) {
  animation-delay: 120ms;
}

.hero__text > :nth-child(3) {
  animation-delay: 240ms;
}

.hero__text > :nth-child(4) {
  animation-delay: 360ms;
}

.hero__text > :nth-child(5) {
  animation-delay: 480ms;
}

.hero__text > :nth-child(6) {
  animation-delay: 600ms;
}

/* Hover en focus */
.button {
  transition:
    transform 200ms var(--motion-ease),
    background-color 200ms,
    color 200ms;
}

.button:hover {
  transform: translateY(-2px);
}

.button--outline:hover {
  background: var(--color-brand-primary);
  color: var(--color-text-inverse);
}

.text-link span {
  display: inline-block;
  transition: transform 200ms var(--motion-ease);
}

.text-link:hover span {
  transform: translateX(var(--spacing-xs));
}

.roast:hover {
  translate: 0 calc(-1 * var(--spacing-sm));
}

.roast__image img {
  transition: transform 400ms var(--motion-ease);
}

.roast:hover .roast__image img {
  transform: scale(1.04);
}

.roast__add {
  transition: transform 200ms var(--motion-ease);
}

.roast__add:hover:not(:disabled) {
  transform: rotate(90deg) scale(1.1);
}

.roast__add:active:not(:disabled) {
  transform: rotate(90deg) scale(0.9);
}

.grid__item:hover,
.grid__item:focus-within,
.commitment:hover {
  translate: 0 calc(-1 * var(--spacing-xs));
}

.trust__item:hover .trust__icon {
  transform: scale(1.15);
}

.trust__icon {
  transition: transform 250ms var(--motion-ease);
}
</style>
