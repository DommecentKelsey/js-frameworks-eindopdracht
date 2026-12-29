<script setup>
import { useId } from 'vue'

defineProps({
  modelValue: { type: String, required: true },
  options: { type: Array, required: true },
})

const emit = defineEmits(['update:modelValue'])

const selectId = useId()
</script>

<template>
  <div class="sort">
    <label class="sort__label" :for="selectId">Sorteren:</label>
    <select
      :id="selectId"
      class="sort__select"
      :value="modelValue"
      @change="emit('update:modelValue', $event.target.value)"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.sort {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  min-height: var(--layout-touch-min);
  padding: var(--spacing-sm) var(--spacing-lg);
  background: var(--color-bg-surface);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-full);
  font-family: var(--font-family-body);
}

.sort:focus-within {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

.sort__label {
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

.sort__select {
  appearance: none;
  padding: 0 var(--spacing-lg) 0 0;
  background: none;
  border: none;
  font-family: inherit;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-primary);
  cursor: pointer;
}

.sort__select:focus {
  outline: none;
}

/* Driehoekje, 10 × 8 zoals in het ontwerp */
.sort::after {
  content: '';
  position: absolute;
  right: var(--spacing-lg);
  width: 0.625rem;
  height: 0.5rem;
  background: var(--color-text-primary);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  pointer-events: none;
}
</style>
