import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// Filteren en sorteren van de producten. De route.query is de bron van waarheid.
const CATEGORY_PARAMS = { subscription: 'abonnementen', extra: 'extras' }

const SORT_OPTIONS = [
  { value: 'price-asc', label: 'Prijs laag naar hoog' },
  { value: 'price-desc', label: 'Prijs hoog naar laag' },
  { value: 'name', label: 'Naam A-Z' },
]
const DEFAULT_SORT = SORT_OPTIONS[0].value

const comparators = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name, 'nl'),
}

// Abonnementen staan altijd vóór de extra's, daarbinnen geldt de gekozen sortering
const CATEGORY_ORDER = ['subscription', 'extra']

export default function useProductFilters(products) {
  const route = useRoute()
  const router = useRouter()

  const priceCeiling = Math.ceil(Math.max(...products.map((product) => product.price)) / 10) * 10

  const category = computed(
    () =>
      Object.keys(CATEGORY_PARAMS).find((key) => CATEGORY_PARAMS[key] === route.query.categorie) ??
      'all',
  )

  const sort = computed(() =>
    SORT_OPTIONS.some((option) => option.value === route.query.sorteer)
      ? route.query.sorteer
      : DEFAULT_SORT,
  )

  // Ongeldige waarden in de url (bijvoorbeeld ?maxprijs=abc) vallen terug op de standaard
  const maxPrice = computed(() => {
    const raw = route.query.maxprijs
    const value = typeof raw === 'string' && raw !== '' ? Number(raw) : NaN
    return Number.isFinite(value) && value >= 0 && value <= priceCeiling ? value : priceCeiling
  })

  const categoryOptions = computed(() => [
    { value: 'all', label: `Alles (${products.length})` },
    {
      value: 'subscription',
      label: `Abonnementen (${products.filter((product) => product.category === 'subscription').length})`,
    },
    {
      value: 'extra',
      label: `Extra's (${products.filter((product) => product.category === 'extra').length})`,
    },
  ])

  // Nieuwe lijst en kopie vóór het sorteren: de brondata blijft ongewijzigd
  const filteredProducts = computed(() => {
    const matches = products.filter(
      (product) =>
        (category.value === 'all' || product.category === category.value) &&
        product.price <= maxPrice.value,
    )
    return [...matches].sort(
      (a, b) =>
        CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) ||
        comparators[sort.value](a, b),
    )
  })

  const hasActiveFilters = computed(
    () => category.value !== 'all' || maxPrice.value < priceCeiling || sort.value !== DEFAULT_SORT,
  )

  function updateQuery(changes) {
    const next = {
      categorie: category.value === 'all' ? undefined : CATEGORY_PARAMS[category.value],
      maxprijs: maxPrice.value < priceCeiling ? String(maxPrice.value) : undefined,
      sorteer: sort.value === DEFAULT_SORT ? undefined : sort.value,
      ...changes,
    }
    const query = Object.fromEntries(
      Object.entries(next).filter(([, value]) => value !== undefined),
    )
    router.replace({ query, hash: route.hash })
  }

  function selectCategory(value) {
    updateQuery({
      categorie: value === 'all' ? undefined : CATEGORY_PARAMS[value],
    })
  }

  function setSort(value) {
    updateQuery({ sorteer: value === DEFAULT_SORT ? undefined : value })
  }

  function setMaxPrice(event) {
    const value = Number(event.target.value)
    updateQuery({ maxprijs: value < priceCeiling ? String(value) : undefined })
  }

  function resetFilters() {
    router.replace({ query: {}, hash: route.hash })
  }

  return {
    SORT_OPTIONS,
    priceCeiling,
    category,
    sort,
    maxPrice,
    categoryOptions,
    filteredProducts,
    hasActiveFilters,
    selectCategory,
    setSort,
    setMaxPrice,
    resetFilters,
  }
}
