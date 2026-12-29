import { computed, ref, watch } from 'vue'
import data from '../data/dommecent_kelsey.json'

const STORAGE_KEY = 'roast-roulette-mandje'
const MIN_QUANTITY = 1
const MAX_QUANTITY = 10

function isValidLine(line) {
  return (
    line &&
    typeof line.id === 'string' &&
    typeof line.price === 'number' &&
    Number.isInteger(line.quantity) &&
    line.quantity >= MIN_QUANTITY
  )
}

// Kapotte of verouderde opslag geeft een leeg mandje
function readStoredLines() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(stored) ? stored.filter(isValidLine) : []
  } catch {
    return []
  }
}

// Gedeelde state buiten de functie: alle componenten gebruiken hetzelfde mandje
const lines = ref(readStoredLines())

watch(
  lines,
  (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    } catch {
      // Opslag niet beschikbaar: het mandje blijft werken tijdens dit bezoek
    }
  },
  { deep: true },
)

// Houdt meerdere tabbladen gelijk
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) lines.value = readStoredLines()
})

const shippingCost = data.coffeeSubscriptionBox.shipping.cost

const itemCount = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
const subtotal = computed(() =>
  lines.value.reduce((sum, line) => sum + line.price * line.quantity, 0),
)
const discount = computed(() =>
  lines.value.reduce(
    (sum, line) => sum + Math.round(line.price * line.quantity * (line.discountPercent ?? 0)) / 100,
    0,
  ),
)
const total = computed(() => subtotal.value - discount.value + shippingCost)

// Wat een abonnement na de eerste maand per maand kost (extra's zijn eenmalig)
const monthlyTotal = computed(() =>
  lines.value
    .filter((line) => line.recurring)
    .reduce(
      (sum, line) =>
        sum +
        line.price * line.quantity -
        Math.round(line.price * line.quantity * (line.discountPercent ?? 0)) / 100,
      0,
    ),
)

function clampQuantity(quantity) {
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, quantity))
}

function add(product, details = product.details) {
  const id = `${product.id}|${details}`
  const existing = lines.value.find((line) => line.id === id)

  if (existing) {
    existing.quantity = clampQuantity(existing.quantity + 1)
    return
  }

  lines.value.push({
    id,
    productId: product.id,
    name: product.name,
    details,
    price: product.price,
    recurring: product.category === 'subscription',
    discountPercent: product.discountPercent ?? 0,
    quantity: 1,
    image: product.images?.[0] ?? null,
  })
}

function remove(id) {
  lines.value = lines.value.filter((line) => line.id !== id)
}

function setQuantity(id, quantity) {
  const line = lines.value.find((item) => item.id === id)
  if (line) line.quantity = clampQuantity(quantity)
}

function clear() {
  lines.value = []
}

export default function useCart() {
  return {
    lines,
    itemCount,
    subtotal,
    discount,
    shippingCost,
    total,
    monthlyTotal,
    add,
    remove,
    setQuantity,
    clear,
  }
}
