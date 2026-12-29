<script setup>
import { computed, useId } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: 'light',
    validator: (value) => ['light', 'dark'].includes(value),
  },
})

const emit = defineEmits(['update:modelValue'])

const maskId = useId()
const isDark = computed(() => props.modelValue === 'dark')

function toggle() {
  emit('update:modelValue', isDark.value ? 'light' : 'dark')
}
</script>

<template>
  <button
    class="toggle"
    type="button"
    role="switch"
    aria-label="Donkere modus"
    :aria-checked="isDark"
    @click="toggle"
  >
    <span class="toggle__track" :class="{ 'toggle__track--dark': isDark }">
      <svg
        class="toggle__knob"
        width="22"
        height="22"
        viewBox="0 0 22 22"
        aria-hidden="true"
        focusable="false"
      >
        <mask v-if="isDark" :id="maskId">
          <rect width="22" height="22" fill="white" />
          <circle cx="16" cy="6" r="8" fill="black" />
        </mask>
        <circle
          cx="11"
          cy="11"
          r="11"
          fill="currentColor"
          :mask="isDark ? `url(#${maskId})` : undefined"
        />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: var(--layout-touch-min);
  min-height: var(--layout-touch-min);
  padding: 0;
  background: none;
  border: 0;
  cursor: pointer;
}

.toggle__track {
  position: relative;
  width: 3.5rem;
  height: 1.875rem;
  background: var(--color-bg-subtle);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-full);
  color: var(--color-brand-accent);
}

.toggle__knob {
  position: absolute;
  top: calc(0.25rem - var(--border-width-thin));
  left: calc(0.25rem - var(--border-width-thin));
  transition: transform 0.2s ease;
}

.toggle__track--dark .toggle__knob {
  transform: translateX(1.625rem);
}

@media (prefers-reduced-motion: reduce) {
  .toggle__knob {
    transition: none;
  }
}
</style>
