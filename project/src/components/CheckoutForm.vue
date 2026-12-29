<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import FormField from './FormField.vue'
import { validate } from '../utils/validation'

const emit = defineEmits(['place-order'])

const values = reactive({
  name: '',
  email: '',
  address: '',
  postalCode: '',
  city: '',
  country: 'België',
})

const fieldRefs = {}
const submitted = ref(false)

// Na de eerste mislukte poging wordt live opnieuw gevalideerd
const errors = computed(() => (submitted.value ? validate(values) : {}))

async function handleSubmit() {
  submitted.value = true
  const currentErrors = validate(values)
  const firstInvalid = Object.keys(values).find((field) => currentErrors[field])

  if (firstInvalid) {
    await nextTick()
    fieldRefs[firstInvalid]?.focus()
    return
  }

  const trimmed = Object.fromEntries(
    Object.entries(values).map(([field, value]) => [field, value.trim()]),
  )
  emit('place-order', trimmed)
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="handleSubmit">
    <h2 class="form__title">Jouw gegevens</h2>

    <FormField
      :ref="(el) => (fieldRefs.name = el)"
      v-model="values.name"
      label="Naam"
      placeholder="Jouw volledige naam"
      autocomplete="name"
      :error="errors.name"
    />
    <FormField
      :ref="(el) => (fieldRefs.email = el)"
      v-model="values.email"
      label="E-mailadres"
      type="email"
      placeholder="naam@voorbeeld.be"
      autocomplete="email"
      :error="errors.email"
    />
    <FormField
      :ref="(el) => (fieldRefs.address = el)"
      v-model="values.address"
      label="Adres"
      placeholder="Straat en huisnummer"
      autocomplete="street-address"
      :error="errors.address"
    />
    <div class="form__row">
      <FormField
        :ref="(el) => (fieldRefs.postalCode = el)"
        v-model="values.postalCode"
        label="Postcode"
        placeholder="8500"
        autocomplete="postal-code"
        :error="errors.postalCode"
      />
      <FormField
        :ref="(el) => (fieldRefs.city = el)"
        v-model="values.city"
        label="Stad"
        placeholder="Kortrijk"
        autocomplete="address-level2"
        :error="errors.city"
      />
    </div>
    <FormField
      :ref="(el) => (fieldRefs.country = el)"
      v-model="values.country"
      label="Land"
      autocomplete="country-name"
      :error="errors.country"
    />

    <button class="form__button" type="submit">Bestelling plaatsen</button>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
  background: var(--color-bg-surface);
  border: var(--border-width-thin) solid var(--color-border-default);
  border-radius: var(--radius-lg);
  font-family: var(--font-family-body);
}

.form__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-xl);
  color: var(--color-text-primary);
}

.form__row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
}

.form__button {
  min-height: var(--layout-touch-min);
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-brand-primary);
  border: none;
  border-radius: var(--radius-full);
  font-family: inherit;
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-inverse);
  cursor: pointer;
}

.form__button:focus-visible {
  outline: var(--border-width-medium) solid var(--color-border-focus);
  outline-offset: 2px;
}

@media (min-width: 37.5rem) {
  .form {
    padding: var(--spacing-xl);
  }

  .form__row {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
