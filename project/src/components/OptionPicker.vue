<script setup>
import { useId } from 'vue'

defineProps({
  legend: { type: String, required: true },
  options: { type: Array, required: true },
  modelValue: { type: [String, Number], default: null },
})

const emit = defineEmits(['update:modelValue'])

const groupName = useId()
</script>

<template>
  <fieldset class="picker">
    <legend class="picker__legend">{{ legend }}</legend>
    <div class="picker__options">
      <label v-for="option in options" :key="option.value" class="option">
        <input
          class="option__input"
          type="radio"
          :name="groupName"
          :value="option.value"
          :checked="option.value === modelValue"
          @change="emit('update:modelValue', option.value)"
        />
        <span class="option__box">
          <span class="option__label">{{ option.label }}</span>
          <span v-if="option.sub" class="option__sub">{{ option.sub }}</span>
        </span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.picker {
  margin: 0;
  padding: 0;
  border: none;
  min-width: 0;
}

.picker__legend {
  margin-bottom: var(--spacing-sm);
  padding: 0;
  font-family: var(--font-family-body);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-primary);
}

.picker__options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.option {
  display: block;
  cursor: pointer;
}

/* Het echte radiovakje blijft bereikbaar voor toetsenbord en schermlezer */
.option__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.option__box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  min-height: var(--layout-touch-min);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg-surface);
  border: var(--border-width-medium) solid var(--color-border-default);
  border-radius: var(--radius-md);
  font-family: var(--font-family-body);
  white-space: nowrap;
}

.option__label {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-primary);
}

.option__sub {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  color: var(--color-text-secondary);
}

.option__input:checked + .option__box {
  background: var(--color-brand-primary);
  border-color: var(--color-brand-primary);
}

.option__input:checked + .option__box .option__label {
  color: var(--color-text-inverse);
}

.option__input:checked + .option__box .option__sub {
  color: var(--color-brand-accent-soft);
}

.option__input:focus-visible + .option__box {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}
</style>
