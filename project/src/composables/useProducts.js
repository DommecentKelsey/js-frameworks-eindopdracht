import data from '../data/dommecent_kelsey.json'
import {
  planLabels,
  planAudiences,
  roastLabels,
  noteLabels,
  grindLabels,
  extraLabels,
  extraDescriptions,
  extraInitials,
  commitmentLabels,
  highlightLabels,
  highlightCards,
  boxTexts,
  specificationValues,
  reviewTexts,
  reviewUsers,
  translate,
} from '../utils/labels'
import { formatPrice } from '../utils/format'

const box = data.coffeeSubscriptionBox

// Standaardkeuzes voor "snel toevoegen" vanuit het overzicht
const DEFAULT_ROAST = 'Medium'
const DEFAULT_GRIND = 'Filter'

const IMAGE_PATH = '/afbeeldingen'

function roastImage(roastName) {
  return `${IMAGE_PATH}/zak-${translate(roastLabels, roastName).toLowerCase()}.png`
}

const planImages = {
  one: [roastImage('Medium')],
  two: [roastImage('Medium'), roastImage('Light')],
  four: [roastImage('Medium'), roastImage('Light'), roastImage('Dark'), roastImage('Light')],
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function commitmentLabel(commitment) {
  return translate(commitmentLabels, commitment.months)
}

const defaultCommitment = commitmentLabel(box.commitments[0])

function subscriptionDetails(roastLabel) {
  return [roastLabel, translate(grindLabels, DEFAULT_GRIND), defaultCommitment].join(' · ')
}

const subscriptions = box.subscriptionPlans.map((plan) => ({
  id: plan.id,
  name: translate(planLabels, plan.label),
  description: [`${plan.bags} × ${plan.gramsPerBag} g`, planAudiences[plan.id]]
    .filter(Boolean)
    .join(' · '),
  price: plan.pricePerMonth,
  category: 'subscription',
  images: planImages[plan.id] ?? [],
  details: subscriptionDetails(translate(roastLabels, DEFAULT_ROAST)),
}))

const extras = box.extras.map((extra) => ({
  id: slugify(extra.name),
  name: translate(extraLabels, extra.name),
  description: translate(extraDescriptions, extra.name),
  price: extra.price,
  category: 'extra',
  images: [],
  initials: translate(extraInitials, extra.name.slice(0, 2).toUpperCase()),
  details: 'Extra · eenmalig',
}))

const products = [...subscriptions, ...extras]

const roasts = box.roastProfiles.map((roast) => ({
  id: slugify(roast.name),
  name: translate(roastLabels, roast.name),
  notes: roast.notes.map((note) => translate(noteLabels, note)).join(' · '),
  stock: roast.stock,
  image: roastImage(roast.name),
}))

const commitments = box.commitments.map((commitment) => ({
  months: commitment.months,
  label: commitment.months === 1 ? '1 maand' : `${commitment.months} maanden`,
  discountPercent: commitment.discountPercent,
  title: commitmentLabel(commitment),
}))

const grinds = box.grindOptions.map((grind) => ({
  value: grind,
  label: translate(grindLabels, grind),
}))

const nextShipDate = new Intl.DateTimeFormat('nl-BE', { dateStyle: 'long' }).format(
  new Date(box.specifications.nextShipDate),
)

// Alles wat de detailpagina over de box zelf toont, in het Nederlands
const boxInfo = {
  name: 'Roast Roulette Koffiebox',
  tagline: translate(boxTexts.tagline, box.tagline),
  description: translate(boxTexts.description, box.description),
  reference: [
    `Plan-ID ${box.planId}`,
    box.provider,
    translate(boxTexts.category, box.category),
  ].join(' · '),
  tags: box.tags.map((tag) => translate(boxTexts.tags, tag)),
  nextShipDate,
  freeShipping: box.shipping.cost === 0,
  shippingDays: box.shipping.days,
}

const specifications = [
  { label: 'Zakgrootte', value: box.specifications.bagSize, tone: 'caramel' },
  {
    label: 'Geroost',
    value: translate(specificationValues.roastedWithin, box.specifications.roastedWithin),
    tone: 'green',
  },
  {
    label: 'Herkomst',
    value: translate(specificationValues.origin, box.specifications.origin),
    tone: 'sand',
  },
  {
    label: 'Verpakking',
    value: translate(specificationValues.packaging, box.specifications.packaging),
    tone: 'sand',
  },
  {
    label: 'Certificering',
    value: translate(specificationValues.certification, box.specifications.certification),
    tone: 'caramel',
  },
  {
    label: 'Cafeïne',
    value: translate(specificationValues.caffeine, box.specifications.caffeine),
    tone: 'green',
  },
  { label: 'Volgende verzending', value: nextShipDate, tone: 'green' },
  {
    label: 'Verzending',
    value: `${box.shipping.cost === 0 ? 'Gratis' : formatPrice(box.shipping.cost)} · ${box.shipping.days} dagen`,
    tone: 'sand',
  },
  {
    label: 'Verzendverpakking',
    value: translate(specificationValues.shippingPackaging, box.shipping.packaging),
    tone: 'caramel',
  },
]

const highlightTones = ['caramel', 'green', 'sand', 'caramel']
const highlightList = box.highlights.map((highlight, index) => ({
  ...translate(highlightCards, highlight),
  tone: highlightTones[index % highlightTones.length],
}))

const highlights = box.highlights.map((highlight) =>
  translate(highlightLabels, highlight) === highlight
    ? { title: highlight, text: '' }
    : highlightLabels[highlight],
)

const reviews = box.reviews.map((review) => ({
  score: review.score,
  text: translate(reviewTexts, review.text),
  user: translate(reviewUsers, review.user),
}))

function findProduct(id) {
  return products.find((product) => product.id === id)
}

export default function useProducts() {
  return {
    products,
    roasts,
    commitments,
    grinds,
    boxInfo,
    specifications,
    highlightCards: highlightList,
    highlights,
    reviews,
    shipping: box.shipping,
    rating: box.rating,
    reviewCount: box.reviewCount,
    inStock: box.inStock,
    findProduct,
    subscriptionDetails,
  }
}
