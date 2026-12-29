<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <AppHeader />
  <main class="page">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped>
.page {
  flex: 1;
}
</style>
