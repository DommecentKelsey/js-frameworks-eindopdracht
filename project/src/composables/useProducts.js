import data from '../data/dommecent_kelsey.json'
import moreExtras from '../data/extra_producten.json'
import {
  planLabels,
  planAudiences,
  roastLabels,
  noteLabels,
  grindLabels,
  extraLabels,
  extraDescriptions,
  extraOrigins,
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

// Bij elke roostgraad hoort een zak die erbij past: bloemig en citrus, karamel en noten, aards
const roastBags = { Licht: 'ethiopia', Medium: 'brazil', Donker: 'sumatra' }

function roastImage(roastName) {
  return `${IMAGE_PATH}/zak-${roastBags[translate(roastLabels, roastName)]}.jpg`
}

// Productfoto's in twee groepen: op de detailpagina wissel je tussen zakken of tussen voorwerpen
function photoSrc(group, id) {
  return `${IMAGE_PATH}/${group === 'bags' ? 'zak' : 'extra'}-${id}.jpg`
}

const bagPhotoList = [
  { id: 'brazil', label: 'Brazil' },
  { id: 'ethiopia', label: 'Ethiopia' },
  { id: 'colombia', label: 'Colombia' },
  { id: 'kenya', label: 'Kenya' },
  { id: 'decaf', label: 'Decaf' },
  { id: 'guatemala', label: 'Guatemala' },
  { id: 'costa-rica', label: 'Costa Rica' },
  { id: 'rwanda', label: 'Rwanda' },
  { id: 'sumatra', label: 'Sumatra' },
].map((photo) => ({
  ...photo,
  src: photoSrc('bags', photo.id),
  alt: `Zak ${photo.label} koffie van Roast Roulette`,
}))

const objectPhotoList = [
  { id: 'proefkaartjes-set', label: 'Proefkaartjes-set' },
  { id: 'handmolen', label: 'Handmolen' },
  { id: 'keramische-mok', label: 'Keramische mok' },
  { id: 'zwanenhalsketel', label: 'Zwanenhalsketel' },
].map((photo) => ({ ...photo, src: photoSrc('objects', photo.id), alt: photo.label }))

const planImages = {
  one: [photoSrc('bags', 'brazil')],
  two: [photoSrc('bags', 'brazil'), photoSrc('bags', 'ethiopia')],
  four: ['brazil', 'ethiopia', 'colombia', 'kenya'].map((id) => photoSrc('bags', id)),
}

// Foto per extra: alleen extra's met een eigen foto komen in de shop
const extraPhotos = {
  'Tasting card set': { group: 'objects', photo: 'proefkaartjes-set' },
  'Decaf swap': { group: 'bags', photo: 'decaf' },
  'Hand grinder': { group: 'objects', photo: 'handmolen' },
  'Ceramic mug': { group: 'objects', photo: 'keramische-mok' },
  'Gooseneck kettle': { group: 'objects', photo: 'zwanenhalsketel' },
  'Guatemala beans': { group: 'bags', photo: 'guatemala' },
  'Costa Rica beans': { group: 'bags', photo: 'costa-rica' },
  'Rwanda beans': { group: 'bags', photo: 'rwanda' },
  'Sumatra beans': { group: 'bags', photo: 'sumatra' },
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
  gallery: 'bags',
  photo: 'brazil',
  images: planImages[plan.id] ?? [],
  details: subscriptionDetails(translate(roastLabels, DEFAULT_ROAST)),
}))

// Extra's uit de opgegeven data, aangevuld met eigen extra's in dezelfde structuur
const extras = [...box.extras, ...moreExtras.extras]
  .filter((extra) => extraPhotos[extra.name])
  .map((extra) => ({
    id: slugify(extra.name),
    name: translate(extraLabels, extra.name),
    description: translate(extraDescriptions, extra.name),
    origin: extraOrigins[extra.name] ?? null,
    price: extra.price,
    category: 'extra',
    gallery: extraPhotos[extra.name].group,
    photo: extraPhotos[extra.name].photo,
    images: [photoSrc(extraPhotos[extra.name].group, extraPhotos[extra.name].photo)],
    details: 'Extra · eenmalig',
  }))

const products = [...subscriptions, ...extras]

// Een foto van een extra opent die extra; de herkomsten van de box zijn alleen een foto
function linkPhotos(photos, group) {
  return photos.map((photo) => ({
    ...photo,
    productId: extras.find((extra) => extra.gallery === group && extra.photo === photo.id)?.id,
  }))
}

const bagPhotos = linkPhotos(bagPhotoList, 'bags')
const objectPhotos = linkPhotos(objectPhotoList, 'objects')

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
    bagPhotos,
    objectPhotos,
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
