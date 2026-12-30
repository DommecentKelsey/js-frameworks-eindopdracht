<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductGallery from '../components/detail/ProductGallery.vue'
import ProductInfo from '../components/detail/ProductInfo.vue'
import CardsBlock from '../components/detail/CardsBlock.vue'
import DetailBand from '../components/detail/DetailBand.vue'
import DetailReviews from '../components/detail/DetailReviews.vue'
import useProducts from '../composables/useProducts'
import '../styles/detail.css'

const route = useRoute()
const router = useRouter()
const { findProduct, bagPhotos, objectPhotos, specifications, highlightCards, reviews } =
  useProducts()

const product = computed(() => findProduct(route.params.id))

// Een zak wisselt tussen de zakken, een voorwerp tussen de voorwerpen.
// Bij een extra zijn dat de extra's zelf, bij de box ook de herkomsten.
const photos = computed(() => {
  const group = product.value.gallery === 'bags' ? bagPhotos : objectPhotos
  return product.value.category === 'subscription'
    ? group
    : group.filter((photo) => photo.productId)
})

const photoId = ref(product.value.photo)
watch(
  () => product.value.photo,
  (id) => {
    photoId.value = id
  },
)

const mainImage = computed(() => photos.value.find((photo) => photo.id === photoId.value))

// Een extra kiezen opent de pagina van die extra, zodat titel, prijs en tekst meewisselen
function selectPhoto(id) {
  const { productId } = photos.value.find((photo) => photo.id === id)
  if (productId) {
    router.push({
      name: 'product',
      params: { id: productId },
      query: route.query,
      hash: route.hash,
    })
  } else {
    photoId.value = id
  }
}
</script>

<template>
  <div class="detail">
    <section class="product container" aria-labelledby="product-title">
      <ProductGallery
        :image="mainImage"
        :photos="photos"
        :active-id="photoId"
        @select-photo="selectPhoto"
      />
      <ProductInfo />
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
