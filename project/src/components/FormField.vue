<script setup>
import { ref, useId } from 'vue'

defineProps({
  label: { type: String, required: true },
  modelValue: { type: String, default: '' },
  error: { type: String, default: '' },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  autocomplete: { type: String, default: 'off' },
  required: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const fieldId = useId()
const input = ref(null)

defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <div class="field">
    <label class="field__label" :for="fieldId">
      {{ label }}<span v-if="required" aria-hidden="true"> *</span>
    </label>
    <input
      :id="fieldId"
      ref="input"
      class="field__input"
      :class="{ 'field__input--error': error }"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :aria-required="required ? 'true' : null"
      :aria-invalid="error ? 'true' : null"
      :aria-describedby="error ? `${fieldId}-error` : null"
      @input="emit('update:modelValue', $event.target.value)"
    />
    <p v-if="error" :id="`${fieldId}-error`" class="field__error">{{ error }}</p>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  min-width: 0;
  font-family: var(--font-family-body);
}

.field__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--font-line-height-xs);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}

.field__input {
  width: 100%;
  height: 3.25rem;
  padding: 0 var(--spacing-lg);
  background: var(--color-bg-page);
  border: var(--border-width-medium) solid var(--color-border-default);
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-size-md);
  line-height: var(--font-line-height-md);
  color: var(--color-text-primary);
}

.field__input::placeholder {
  color: var(--color-text-secondary);
}

.field__input:focus {
  outline: none;
  border-color: var(--color-border-focus);
}

.field__input--error,
.field__input--error:focus {
  background: var(--color-status-error-soft);
  border-color: var(--color-status-error);
}

.field__input--error:focus-visible {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

.field__error {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-status-error);
}
</style>
