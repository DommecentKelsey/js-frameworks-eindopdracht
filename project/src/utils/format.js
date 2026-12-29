const priceFormatter = new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR' })

export function formatPrice(amount) {
  return priceFormatter.format(amount)
}
