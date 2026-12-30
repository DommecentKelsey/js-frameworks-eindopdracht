<script setup>
import { useId } from 'vue'

const props = defineProps({
  legend: { type: String, required: true },
  options: { type: Array, required: true },
  // Eén keuze: een waarde. Meerdere keuzes (multiple): een lijst met waarden.
  modelValue: { type: [String, Number, Array], default: null },
  multiple: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const groupName = useId()

function isSelected(value) {
  return props.multiple ? props.modelValue.includes(value) : props.modelValue === value
}

function choose(value) {
  if (!props.multiple) {
    emit('update:modelValue', value)
    return
  }
  const next = isSelected(value)
    ? props.modelValue.filter((item) => item !== value)
    : [...props.modelValue, value]
  emit('update:modelValue', next)
}
</script>

<template>
  <fieldset class="picker">
    <legend class="picker__legend">{{ legend }}</legend>
    <div class="picker__options">
      <label v-for="option in options" :key="option.value" class="option">
        <input
          class="option__input"
          :type="multiple ? 'checkbox' : 'radio'"
          :name="groupName"
          :value="option.value"
          :checked="isSelected(option.value)"
          :disabled="option.disabled"
          @change="choose(option.value)"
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
  display: flex;
  cursor: pointer;
}

.option:has(:disabled) {
  cursor: not-allowed;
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
  justify-content: center;
  gap: var(--spacing-xs);
  box-sizing: border-box;
  min-height: var(--layout-touch-min);
  max-inline-size: 9rem;
  padding: var(--spacing-sm) var(--spacing-md);
  text-align: center;
  background: var(--color-bg-surface);
  border: var(--border-width-medium) solid var(--color-border-default);
  border-radius: var(--radius-md);
  font-family: var(--font-family-body);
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

.option__input:disabled + .option__box {
  opacity: 0.5;
  cursor: not-allowed;
}

.option__input:focus-visible + .option__box {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

/* Tablet: smalle kolom, dus twee gelijke kolommen en een oneven laatste keuze over de volle breedte */
@media (min-width: 37.5rem) and (max-width: 63.9375rem) {
  .picker__options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .option__box {
    max-inline-size: none;
    width: 100%;
  }

  .option:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
}
</style>
