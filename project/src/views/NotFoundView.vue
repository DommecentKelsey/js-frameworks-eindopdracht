<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="view">
    <h1>Pagina niet gevonden</h1>
    <RouterLink :to="{ name: 'overview' }">Terug naar het overzicht</RouterLink>
  </section>
</template>

<style scoped>
.view {
  padding: var(--spacing-2xl) var(--spacing-md);
}
</style>
