<script setup>
import { computed, ref } from 'vue'
import ProductGallery from '../components/detail/ProductGallery.vue'
import ProductInfo from '../components/detail/ProductInfo.vue'
import CardsBlock from '../components/detail/CardsBlock.vue'
import DetailBand from '../components/detail/DetailBand.vue'
import DetailReviews from '../components/detail/DetailReviews.vue'
import useProducts from '../composables/useProducts'
import '../styles/detail.css'

const BOX_IMAGE = '/afbeeldingen/unboxing.jpg'
const BOX_IMAGE_ALT = 'Open koffiebox met twee zakken koffie, proefkaartjes en koffiebonen'

const { roasts, specifications, highlightCards, reviews } = useProducts()

const roastId = ref(roasts.find((roast) => roast.id === 'medium').id)

// Eerst de boxfoto; kies je een roostergraad of een miniatuur, dan toont de grote foto die zak
const showBag = ref(false)

const mainImage = computed(() => {
  const roast = roasts.find((option) => option.id === roastId.value)
  return showBag.value
    ? { src: roast.image, alt: `Zak ${roast.name.toLowerCase()} gerooste koffie` }
    : { src: BOX_IMAGE, alt: BOX_IMAGE_ALT }
})

function selectRoast(id) {
  roastId.value = id
  showBag.value = true
}
</script>

<template>
  <div class="detail">
    <section class="product container" aria-labelledby="product-title">
      <ProductGallery
        :image="mainImage"
        :is-bag="showBag"
        :roasts="roasts"
        :active-id="roastId"
        @select-roast="selectRoast"
      />
      <ProductInfo :roast-id="roastId" @select-roast="selectRoast" />
    </section>

    <CardsBlock id="specs-title" title="Op de zak" :cards="specifications" />
    <CardsBlock
      id="why-title"
      title="Waarom Roast Roulette"
      :cards="highlightCards"
      compact
      four-columns
    />
    <DetailBand />
    <DetailReviews :reviews="reviews" />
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
</style>
