import { computed, ref, watch } from 'vue'
import data from '../data/dommecent_kelsey.json'
import useProducts from './useProducts'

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

const { findProduct } = useProducts()

// De foto komt altijd van het huidige product, zo blijft een oud mandje werken na een nieuwe foto
function withCurrentImage(line) {
  return { ...line, image: findProduct(line.productId)?.images?.[0] ?? null }
}

// Kapotte of verouderde opslag geeft een leeg mandje
function readStoredLines() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(stored) ? stored.filter(isValidLine).map(withCurrentImage) : []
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

// Afronden op centen voorkomt kommagetallen zoals 0,1 + 0,2 = 0,30000000000000004
const toCents = (amount) => Math.round(amount * 100) / 100

const shippingCost = data.coffeeSubscriptionBox.shipping.cost

const itemCount = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
// Korting van één regel, in centen afgerond
function lineDiscount(line) {
  return Math.round(line.price * line.quantity * (line.discountPercent ?? 0)) / 100
}

// Wat een regel nu kost: de eerste maand met looptijdkorting, extra's eenmalig
function firstPayment(line) {
  return toCents(line.price * line.quantity - lineDiscount(line))
}

const subtotal = computed(() =>
  toCents(lines.value.reduce((sum, line) => sum + firstPayment(line), 0)),
)
const total = computed(() => toCents(subtotal.value + shippingCost))

// Wat een abonnement na de eerste maand per maand kost (extra's zijn eenmalig)
const monthlyTotal = computed(() =>
  toCents(
    lines.value
      .filter((line) => line.recurring)
      .reduce((sum, line) => sum + line.price * line.quantity - lineDiscount(line), 0),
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
    firstPayment,
    shippingCost,
    total,
    monthlyTotal,
    add,
    remove,
    setQuantity,
    clear,
  }
}
