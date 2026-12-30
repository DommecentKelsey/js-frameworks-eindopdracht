<script setup>
defineProps({
  options: { type: Array, required: true },
  selected: { type: String, default: 'all' },
})

const emit = defineEmits(['select'])
</script>

<template>
  <ul class="filter-bar" aria-label="Filter op categorie">
    <li v-for="option in options" :key="option.value">
      <button
        class="chip"
        :class="{ 'chip--active': option.value === selected }"
        type="button"
        :aria-pressed="option.value === selected"
        @click="emit('select', option.value)"
      >
        {{ option.label }}
      </button>
    </li>
  </ul>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

.chip {
  min-height: var(--layout-touch-min);
  padding: var(--spacing-sm) var(--spacing-lg);
  background: var(--color-bg-surface);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-full);
  font-family: var(--font-family-body);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-primary);
  cursor: pointer;
}

.chip--active {
  background: var(--color-brand-primary);
  border-color: var(--color-brand-primary);
  color: var(--color-text-inverse);
}

.chip:focus-visible {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .filter-bar {
    justify-content: center;
  }
}
</style>
