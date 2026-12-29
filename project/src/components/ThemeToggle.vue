<script setup>
import { computed, useId } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: 'light',
    validator: (waarde) => ['light', 'dark'].includes(waarde),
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
    class="schakelaar"
    type="button"
    role="switch"
    aria-label="Donkere modus"
    :aria-checked="isDark"
    @click="toggle"
  >
    <span class="schakelaar__spoor" :class="{ 'schakelaar__spoor--donker': isDark }">
      <svg
        class="schakelaar__knop"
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
.schakelaar {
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

.schakelaar__spoor {
  position: relative;
  width: 3.5rem;
  height: 1.875rem;
  background: var(--color-bg-subtle);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-full);
  color: var(--color-brand-accent);
}

.schakelaar__knop {
  position: absolute;
  top: calc(0.25rem - var(--border-width-thin));
  left: calc(0.25rem - var(--border-width-thin));
  transition: transform 0.2s ease;
}

.schakelaar__spoor--donker .schakelaar__knop {
  transform: translateX(1.625rem);
}

@media (prefers-reduced-motion: reduce) {
  .schakelaar__knop {
    transition: none;
  }
}
</style>
