<script setup>
import { RouterLink } from 'vue-router'
import vReveal from '../../directives/reveal'

defineProps({
  roasts: { type: Array, required: true },
  inStock: { type: Boolean, required: true },
})

const emit = defineEmits(['add-roast'])

const roastTones = ['caramel', 'green', 'sand']

function pad(number) {
  return String(number).padStart(2, '0')
}
</script>

<template>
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
              @click="emit('add-roast', roast)"
            >
              +
            </button>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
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

@media (max-width: 63.9375rem) {
  .roasts__intro {
    align-items: center;
    text-align: center;
  }

  .roast {
    text-align: center;
  }

  .roast__footer {
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--spacing-md);
  }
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
</style>
