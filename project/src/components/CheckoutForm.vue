<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import FormField from './FormField.vue'
import { validate } from '../utils/validation'

defineProps({
  // De verzendknop staat in het overzicht en verwijst met dit id naar het formulier
  formId: { type: String, default: 'checkout-form' },
})

const emit = defineEmits(['place-order', 'error-count'])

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

const errorCount = computed(() => Object.keys(errors.value).length)

watch(errorCount, (count) => emit('error-count', count))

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
  <form :id="formId" class="form" novalidate @submit.prevent="handleSubmit">
    <h2 class="form__title">Jouw gegevens</h2>

    <p v-if="errorCount" class="form__banner" role="alert">
      {{ errorCount }} {{ errorCount === 1 ? 'veld is' : 'velden zijn' }} niet correct ingevuld. Je
      bestelling wordt pas verzonden als alles klopt.
    </p>

    <div class="form__row">
      <FormField
        :ref="(el) => (fieldRefs.name = el)"
        v-model="values.name"
        label="Volledige naam"
        placeholder="Voornaam Achternaam"
        autocomplete="name"
        required
        :error="errors.name"
      />
      <FormField
        :ref="(el) => (fieldRefs.email = el)"
        v-model="values.email"
        label="E-mail"
        type="email"
        placeholder="naam@voorbeeld.be"
        autocomplete="email"
        required
        :error="errors.email"
      />
    </div>
    <div class="form__row">
      <FormField
        :ref="(el) => (fieldRefs.address = el)"
        v-model="values.address"
        label="Adres"
        placeholder="Straat en huisnummer"
        autocomplete="street-address"
        required
        :error="errors.address"
      />
      <FormField
        :ref="(el) => (fieldRefs.postalCode = el)"
        v-model="values.postalCode"
        label="Postcode"
        placeholder="1000"
        autocomplete="postal-code"
        required
        :error="errors.postalCode"
      />
    </div>
    <div class="form__row">
      <FormField
        :ref="(el) => (fieldRefs.city = el)"
        v-model="values.city"
        label="Stad"
        placeholder="Brussel"
        autocomplete="address-level2"
        required
        :error="errors.city"
      />
      <FormField
        :ref="(el) => (fieldRefs.country = el)"
        v-model="values.country"
        label="Land"
        autocomplete="country-name"
        required
        :error="errors.country"
      />
    </div>

    <p class="form__hint">* verplicht veld</p>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: var(--color-bg-surface);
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

.form__banner {
  margin: 0;
  padding: var(--spacing-md);
  background: var(--color-status-error-soft);
  border: var(--border-width-thin) solid var(--color-status-error);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
}

.form__row {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
}

.form__hint {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
  color: var(--color-text-secondary);
}

@media (min-width: 37.5rem) {
  .form {
    padding: var(--spacing-xl);
  }
}

@media (min-width: 64rem) {
  .form__row {
    grid-template-columns: 1fr 1fr;
  }
}

/* Mobiel en tablet (onder 1024px): tekst gecentreerd */
@media (max-width: 63.9375rem) {
  .form__hint {
    text-align: center;
  }
}
</style>
