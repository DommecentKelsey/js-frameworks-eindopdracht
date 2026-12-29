<script setup>
defineProps({
  count: { type: Number, required: true },
  total: { type: Number, required: true },
})
</script>

<template>
  <p class="result-count" role="status">
    {{ count }} van {{ total }} {{ total === 1 ? 'product' : 'producten' }}
  </p>
</template>

<style scoped>
.result-count {
  margin: 0;
  font-family: var(--font-family-body);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}
</style>
