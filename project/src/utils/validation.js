const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const POSTAL_CODE_PATTERN = /^[A-Za-z0-9 ]{4,10}$/

const rules = {
  name: (value) => (value.length >= 2 ? '' : 'Vul je volledige naam in.'),
  email: (value) => (EMAIL_PATTERN.test(value) ? '' : 'Vul een geldig e-mailadres in.'),
  address: (value) => (value ? '' : 'Vul je adres in.'),
  postalCode: (value) => (POSTAL_CODE_PATTERN.test(value) ? '' : 'Vul een geldige postcode in.'),
  city: (value) => (value ? '' : 'Vul je stad in.'),
  country: (value) => (value ? '' : 'Kies een land.'),
}

// Trimt elke waarde en geeft { veld: melding } terug, leeg object als alles klopt
export function validate(values) {
  const errors = {}
  for (const [field, rule] of Object.entries(rules)) {
    const message = rule((values[field] ?? '').trim())
    if (message) errors[field] = message
  }
  return errors
}
