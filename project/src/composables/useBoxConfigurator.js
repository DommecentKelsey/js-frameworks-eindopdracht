import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import useCart from './useCart'
import useProducts from './useProducts'
import { formatPrice } from '../utils/format'

const MAX_QUANTITY = 10
const LOW_STOCK_LIMIT = 100
const ADDED_MESSAGE_MS = 2500
const subscriptionsLink = { name: 'overview', query: { categorie: 'abonnementen' }, hash: '#shop' }
const extrasLink = { name: 'overview', query: { categorie: 'extras' }, hash: '#shop' }

// De keuzes op de detailpagina: bij een box de looptijd, maling, extra's, aantal en toevoegen,
// bij een extra alleen het aantal en toevoegen.
// De gekozen roostergraad wordt van buiten meegegeven.
export default function useBoxConfigurator(roastId) {
  const route = useRoute()
  const router = useRouter()
  const { products, roasts, commitments, grinds, findProduct } = useProducts()
  const { add } = useCart()

  // Kwam je van het overzicht? Dan open je het met dezelfde filters terug
  const previousPath = router.options.history.state.back
  const overviewLink =
    typeof previousPath === 'string' && router.resolve(previousPath).name === 'overview'
      ? previousPath
      : { name: 'overview', hash: '#shop' }

  const subscriptions = products.filter((product) => product.category === 'subscription')
  const extras = products.filter((product) => product.category === 'extra')

  const product = computed(() => findProduct(route.params.id))
  const isBox = computed(() => product.value.category === 'subscription')

  // De box staat in de url (/product/two); bij een extra staat de eerste box klaar
  const planId = computed(() => (isBox.value ? product.value.id : subscriptions[0].id))
  const plan = computed(() => findProduct(planId.value))

  const commitmentMonths = ref(commitments[0].months)
  const grind = ref(grinds.find((option) => option.value === 'Filter').value)
  const selectedExtras = ref([])

  const commitment = computed(() =>
    commitments.find((option) => option.months === commitmentMonths.value),
  )
  const roast = computed(() => roasts.find((option) => option.id === roastId.value))
  const grindLabel = computed(() => grinds.find((option) => option.value === grind.value).label)

  function discountedPrice(price) {
    return Math.round(price * (100 - commitment.value.discountPercent)) / 100
  }

  const monthlyPrice = computed(() => discountedPrice(plan.value.price))

  const quantity = ref(1)
  const monthlyTotal = computed(() => Math.round(monthlyPrice.value * quantity.value * 100) / 100)
  const extraTotal = computed(() => Math.round(product.value.price * quantity.value * 100) / 100)

  const planOptions = computed(() =>
    subscriptions.map((subscription) => ({
      value: subscription.id,
      label: subscription.name,
      sub: `${formatPrice(discountedPrice(subscription.price))} / maand`,
    })),
  )
  const commitmentOptions = commitments.map((option) => ({
    value: option.months,
    label: option.title,
    sub: option.discountPercent ? `${option.discountPercent}% korting` : '',
  }))
  const roastOptions = roasts.map((option) => ({
    value: option.id,
    label: option.name,
    sub: option.stock === 0 ? 'Uitverkocht' : option.notes,
    disabled: option.stock === 0,
  }))
  const extraOptions = extras.map((extra) => ({
    value: extra.id,
    label: extra.name,
    sub: formatPrice(extra.price),
  }))

  const lowStockText = roasts
    .filter((item) => item.stock > 0 && item.stock < LOW_STOCK_LIMIT)
    .map((item) => `${item.name}: nog maar ${item.stock} zakken`)
    .join(' · ')
  const stockText = `Voorraad: ${roasts.map((item) => `${item.name} ${item.stock} zakken`).join(' · ')}`

  function selectPlan(id) {
    router.replace({ name: 'product', params: { id }, query: route.query, hash: route.hash })
  }

  const added = ref(false)
  let addedTimer = null

  // Een andere pagina start met aantal 1 en zonder bevestiging
  watch(
    () => route.params.id,
    () => {
      quantity.value = 1
      added.value = false
    },
  )

  function addBox() {
    const { title, discountPercent } = commitment.value
    const commitmentText = discountPercent
      ? `Looptijd ${title}, ${discountPercent}% korting`
      : title
    const details = [roast.value.name, grindLabel.value, commitmentText].join(' · ')
    const boxLine = {
      ...plan.value,
      discountPercent: commitment.value.discountPercent,
      images: plan.value.images.slice(0, 1),
    }
    for (let count = 0; count < quantity.value; count++) add(boxLine, details)
    selectedExtras.value.forEach((id) => add(findProduct(id)))
  }

  function addToCart() {
    if (isBox.value) {
      addBox()
    } else {
      for (let count = 0; count < quantity.value; count++) add(product.value)
    }

    added.value = true
    clearTimeout(addedTimer)
    addedTimer = setTimeout(() => {
      added.value = false
    }, ADDED_MESSAGE_MS)
  }

  onBeforeUnmount(() => clearTimeout(addedTimer))

  return {
    overviewLink,
    subscriptionsLink,
    extrasLink,
    product,
    isBox,
    planId,
    commitmentMonths,
    grind,
    selectedExtras,
    quantity,
    MAX_QUANTITY,
    monthlyPrice,
    monthlyTotal,
    extraTotal,
    planOptions,
    commitmentOptions,
    roastOptions,
    extraOptions,
    stockText,
    lowStockText,
    added,
    selectPlan,
    addToCart,
  }
}
