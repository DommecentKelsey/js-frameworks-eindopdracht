<script setup>
import SpecCard from '../SpecCard.vue'
import vReveal from '../../directives/reveal'

defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  cards: { type: Array, required: true },
  compact: { type: Boolean, default: false },
  fourColumns: { type: Boolean, default: false },
})
</script>

<template>
  <section v-reveal class="block" :class="{ 'block--compact': compact }" :aria-labelledby="id">
    <div class="container">
      <h2 :id="id" class="block__title">{{ title }}</h2>
      <ul class="cards" :class="{ 'cards--four': fourColumns }">
        <li v-for="card in cards" :key="card.label">
          <SpecCard :label="card.label" :value="card.value" :tone="card.tone" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.block {
  padding-block: var(--section-space);
}

.block--compact {
  padding-block: var(--spacing-xl);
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
</style>
