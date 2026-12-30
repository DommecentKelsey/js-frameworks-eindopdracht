<script setup>
import { computed, ref, watch } from 'vue'
import FilterBar from '../FilterBar.vue'
import SortSelect from '../SortSelect.vue'
import ResultCount from '../ResultCount.vue'
import ProductCard from '../ProductCard.vue'
import CommitmentsBlock from './CommitmentsBlock.vue'
import useProductFilters from '../../composables/useProductFilters'
import { formatPrice } from '../../utils/format'
import vReveal from '../../directives/reveal'

const props = defineProps({
  products: { type: Array, required: true },
  commitments: { type: Array, required: true },
  inStock: { type: Boolean, required: true },
})

const emit = defineEmits(['add-to-cart'])

const {
  SORT_OPTIONS,
  priceCeiling,
  category,
  sort,
  maxPrice,
  categoryOptions,
  filteredProducts,
  hasActiveFilters,
  selectCategory,
  setSort,
  setMaxPrice,
  resetFilters,
} = useProductFilters(props.products)

// Eerst 6 kaarten, de rest komt na "Toon meer"
const INITIAL_COUNT = 6
const visibleCount = ref(INITIAL_COUNT)
const visibleProducts = computed(() => filteredProducts.value.slice(0, visibleCount.value))
const hasMore = computed(() => filteredProducts.value.length > visibleCount.value)

function showAll() {
  visibleCount.value = filteredProducts.value.length
}

// Een ander filter of andere sortering begint opnieuw met 6 kaarten
watch([category, sort, maxPrice], () => {
  visibleCount.value = INITIAL_COUNT
})
</script>

<template>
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
            <output class="price-filter__value" for="max-price">{{ formatPrice(maxPrice) }}</output>
          </div>
          <ResultCount :count="filteredProducts.length" :total="products.length" />
        </div>
      </div>

      <ul v-if="filteredProducts.length" class="grid">
        <li
          v-for="(product, index) in visibleProducts"
          :key="product.id"
          v-reveal="(index % 3) * 100"
          class="grid__item"
        >
          <ProductCard
            :product="product"
            :disabled="!inStock"
            @add-to-cart="emit('add-to-cart', $event)"
          />
        </li>
      </ul>
      <div v-else class="empty">
        <p class="empty__text">Geen producten gevonden voor deze filters.</p>
        <button class="button button--outline" type="button" @click="resetFilters">
          Wis filters
        </button>
      </div>
      <div v-if="hasMore" class="more">
        <button class="button button--outline" type="button" @click="showAll">
          Toon alle {{ filteredProducts.length }} producten
        </button>
      </div>
      <p v-if="hasActiveFilters && filteredProducts.length" class="visually-hidden" role="status">
        {{ filteredProducts.length }} van {{ products.length }} producten getoond
      </p>

      <CommitmentsBlock :commitments="commitments" />
    </div>
  </section>
</template>

<style scoped>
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

.more {
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-xl);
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

@media (max-width: 63.9375rem) {
  .shop__heading {
    text-align: center;
  }

  .empty {
    align-items: center;
    text-align: center;
  }

  .filters__row,
  .filters__category,
  .price-filter {
    flex-wrap: wrap;
    justify-content: center;
  }
}

@media (min-width: 37.5rem) {
  .filters {
    padding: var(--spacing-lg);
  }
}

.grid__item:hover,
.grid__item:focus-within {
  translate: 0 calc(-1 * var(--spacing-xs));
}
</style>
