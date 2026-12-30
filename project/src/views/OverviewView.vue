<script setup>
import HeroSection from '../components/overview/HeroSection.vue'
import RoastsSection from '../components/overview/RoastsSection.vue'
import RitualSection from '../components/overview/RitualSection.vue'
import BandSection from '../components/overview/BandSection.vue'
import ShopSection from '../components/overview/ShopSection.vue'
import UnboxingSection from '../components/overview/UnboxingSection.vue'
import TrustSection from '../components/overview/TrustSection.vue'
import ReviewsSection from '../components/overview/ReviewsSection.vue'
import useProducts from '../composables/useProducts'
import useCart from '../composables/useCart'
import '../styles/overzicht.css'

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
  findProduct,
  subscriptionDetails,
} = useProducts()
const { add } = useCart()

// De plus op een roostergraadkaart voegt "Eén zak" toe met die roostergraad
function addRoast(roast) {
  add(findProduct('one'), subscriptionDetails(roast.name))
}

function addToCart(product) {
  add(product)
}
</script>

<template>
  <div class="overview">
    <HeroSection
      :rating="rating"
      :review-count="reviewCount"
      :in-stock="inStock"
      :shipping="shipping"
    />
    <RoastsSection :roasts="roasts" :in-stock="inStock" @add-roast="addRoast" />
    <RitualSection />
    <BandSection />
    <ShopSection
      :products="products"
      :commitments="commitments"
      :in-stock="inStock"
      @add-to-cart="addToCart"
    />
    <UnboxingSection />
    <TrustSection :highlights="highlights" />
    <ReviewsSection :reviews="reviews" />
  </div>
</template>

<style scoped>
.overview {
  --page-padding: var(--spacing-md);
  --section-space: var(--spacing-2xl);
  --motion-duration: 700ms;
  --motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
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
</style>
