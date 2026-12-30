<script setup>
import { RouterLink } from 'vue-router'
import PageHero from '../components/PageHero.vue'
</script>

<template>
  <div class="not-found">
    <PageHero
      title="Pagina niet gevonden"
      subtitle="Deze pagina bestaat niet (meer), of de link klopt niet."
      title-id="not-found-title"
    />

    <section class="content" aria-labelledby="not-found-heading">
      <p class="content__code" aria-hidden="true">404</p>
      <h2 id="not-found-heading" class="content__title">Hier is niets te proeven</h2>
      <p class="content__text">
        De pagina die je zoekt bestaat niet meer of is verhuisd. Ga terug naar het overzicht of
        bekijk je mandje.
      </p>
      <div class="content__actions">
        <RouterLink class="button button--primary" :to="{ name: 'overview' }">
          Terug naar het overzicht
        </RouterLink>
        <RouterLink class="button button--outline" :to="{ name: 'cart' }">
          Bekijk je mandje
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-2xl) var(--spacing-md);
  background: var(--color-bg-page);
  font-family: var(--font-family-body);
  text-align: center;
}

.content__code {
  margin: 0;
  font-family: var(--font-family-heading);
  /* Groter dan de lettergroottes in variabelen.css: dit is een decoratief cijfer */
  font-size: 7rem;
  line-height: 1;
  color: var(--color-brand-accent);
}

.content__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
  color: var(--color-text-primary);
}

.content__text {
  max-width: 35rem;
  margin: 0;
  font-size: var(--font-size-lg);
  line-height: var(--font-line-height-lg);
  color: var(--color-text-secondary);
}

.content__actions {
  display: flex;
  flex-direction: column;
  align-self: stretch;
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: var(--layout-touch-min);
  padding: var(--spacing-md) var(--spacing-lg);
  border: var(--border-width-medium) solid transparent;
  border-radius: var(--radius-full);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  text-decoration: none;
  transition: translate 200ms;
}

.button:hover {
  translate: 0 -2px;
}

.button:focus-visible {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

.button--primary {
  background: var(--color-brand-accent);
  color: var(--color-bg-inverse);
}

.button--outline {
  border-color: var(--color-brand-primary);
  color: var(--color-brand-primary);
}

@media (min-width: 37.5rem) {
  .content {
    padding-block: var(--spacing-3xl);
  }

  .content__code {
    font-size: 8rem;
  }

  .content__actions {
    flex-direction: row;
    align-self: auto;
  }
}

@media (min-width: 64rem) {
  .content {
    padding-block: 6rem;
  }

  .content__code {
    font-size: 10rem;
  }
}
</style>
