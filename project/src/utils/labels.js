// Nederlandse labels voor waarden uit het JSON-bestand. De JSON blijft Engels en ongewijzigd.

const planLabels = { 'One bag': 'Eén zak', 'Two bags': 'Twee zakken', 'Four bags': 'Vier zakken' }

const planAudiences = {
  one: 'elke maand een nieuwe herkomst',
  two: 'ideaal voor twee koffiedrinkers',
  four: 'voor het hele huishouden of kantoor',
}

const roastLabels = { Light: 'Licht', Medium: 'Medium', Dark: 'Donker' }

const noteLabels = {
  Floral: 'Bloemig',
  Citrus: 'Citrus',
  Caramel: 'Karamel',
  Nutty: 'Noten',
  Cocoa: 'Cacao',
  Smoky: 'Rokerig',
}

const grindLabels = {
  'Whole bean': 'Hele bonen',
  Espresso: 'Espresso',
  Filter: 'Filter',
  'French press': 'Cafetière',
  'Moka pot': 'Mokkapot',
}

const extraLabels = {
  'Pour-over dripper': 'Pour-over houder',
  'Tasting card set': 'Proefkaartjes-set',
  'Decaf swap': 'Cafeïnevrije wissel',
}

const extraDescriptions = {
  'Pour-over dripper': 'Zet je koffie langzaam en met veel aroma.',
  'Tasting card set': 'Kaartjes voor proefnotities en favoriete herkomsten.',
  'Decaf swap': 'Wissel je zak om voor cafeïnevrij zonder smaakverlies.',
}

const extraInitials = {
  'Pour-over dripper': 'PO',
  'Tasting card set': 'PK',
  'Decaf swap': 'CW',
}

const commitmentLabels = { 1: 'Maand tot maand', 3: '3 maanden', 6: '6 maanden', 12: '12 maanden' }

const highlightLabels = {
  'Roasted to order': { title: 'Geroost op bestelling', text: 'Vers gebrand voor jouw box' },
  'Direct trade with farmers': { title: 'Direct van de boer', text: 'Directe handel, fair trade' },
  'Free shipping': {
    title: 'Gratis verzending',
    text: 'In een recyclebare brievenbusverpakking',
  },
  'Skip or cancel anytime': { title: 'Pauzeer of zeg op', text: 'Wanneer je maar wilt' },
}

// Kaarten "Waarom Roast Roulette" op de detailpagina: klein label + stelling
const highlightCards = {
  'Roasted to order': { label: 'Vers geroost', value: 'Geroost op bestelling' },
  'Direct trade with farmers': { label: 'Directe handel', value: 'Directe handel met boeren' },
  'Free shipping': { label: 'Gratis verzending', value: 'Gratis verzending' },
  'Skip or cancel anytime': { label: 'Flexibel', value: 'Pauzeer of zeg op wanneer je wilt' },
}

const boxTexts = {
  tagline: {
    'A new origin at your door every month.': 'Elke maand een nieuwe herkomst aan je deur.',
  },
  description: {
    'A monthly delivery of freshly roasted specialty coffee from small farms around the world. Every box includes tasting notes, a story about the producer and brewing tips. Pause, skip or cancel whenever you like.':
      'Een maandelijkse levering verse specialty koffie van kleine boerderijen wereldwijd. In elke box zitten proefnotities, het verhaal van de producent en brewtips. Pauzeer, sla over of zeg op wanneer je wilt.',
  },
  category: { 'Food & Drink > Subscriptions': 'Eten & Drinken › Abonnementen' },
  tags: {
    coffee: 'koffie',
    subscription: 'abonnement',
    specialty: 'specialty',
    roasted: 'gebrand',
    beans: 'bonen',
  },
}

const specificationValues = {
  roastedWithin: { '7 days of shipping': 'binnen 7 dagen na verzending' },
  origin: { 'Single origin': 'Single origin' },
  packaging: { 'Resealable valve bag': 'Hersluitbare ventielzak' },
  certification: { 'Fair trade': 'Fair trade' },
  caffeine: { 'Regular or decaf': 'Regulier of cafeïnevrij' },
  shippingPackaging: { 'Recyclable, letterbox size': 'Recyclebaar, brievenbusformaat' },
}

const reviewTexts = {
  'Every month a surprise, never a bad bag.': 'Elke maand een verrassing, nooit een slechte zak.',
  'Easy to skip when I am on holiday.': 'Makkelijk over te slaan als ik op vakantie ben.',
}

const reviewUsers = { 'Verified subscriber': 'Geverifieerde abonnee' }

// Onbekende waarde: toon de originele tekst uit de data in plaats van een leeg label
function translate(labels, value) {
  return labels[value] ?? value
}

export {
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
}
