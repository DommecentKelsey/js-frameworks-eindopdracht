<script setup>
const props = defineProps({
  modelValue: { type: Number, required: true },
  min: { type: Number, default: 1 },
  max: { type: Number, default: 99 },
})

const emit = defineEmits(['update:modelValue'])

function change(step) {
  emit('update:modelValue', props.modelValue + step)
}
</script>

<template>
  <div class="stepper" role="group" aria-label="Aantal">
    <button
      class="stepper__button stepper__button--minus"
      type="button"
      aria-label="Eén minder"
      :disabled="modelValue <= min"
      @click="change(-1)"
    ></button>
    <output class="stepper__value" aria-live="polite">{{ modelValue }}</output>
    <button
      class="stepper__button stepper__button--plus"
      type="button"
      aria-label="Eén meer"
      :disabled="modelValue >= max"
      @click="change(1)"
    ></button>
  </div>
</template>

<style scoped>
.stepper {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs);
  background: var(--color-bg-surface);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-full);
  font-family: var(--font-family-body);
}

.stepper__button {
  position: relative;
  flex-shrink: 0;
  width: var(--layout-touch-min);
  height: var(--layout-touch-min);
  padding: 0;
  background: var(--color-bg-subtle);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
}

/* Min- en plusteken getekend met twee balkjes van 14 × 2 */
.stepper__button::before,
.stepper__button::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  background: var(--color-text-primary);
  transform: translate(-50%, -50%);
}

.stepper__button::before {
  width: 0.875rem;
  height: var(--border-width-medium);
}

.stepper__button--plus::after {
  width: var(--border-width-medium);
  height: 0.875rem;
}

.stepper__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.stepper__button:focus-visible {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

.stepper__value {
  min-width: 1.75rem;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  text-align: center;
  color: var(--color-text-primary);
}
</style>
