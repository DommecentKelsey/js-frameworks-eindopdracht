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
  'Hand grinder': 'Handmolen',
  'Ceramic mug': 'Keramische mok',
  'Gooseneck kettle': 'Zwanenhalsketel',
  'Guatemala beans': 'Guatemala',
  'Costa Rica beans': 'Costa Rica',
  'Rwanda beans': 'Rwanda',
  'Sumatra beans': 'Sumatra',
}

const extraDescriptions = {
  'Pour-over dripper': 'Zet je koffie langzaam en met veel aroma.',
  'Tasting card set': 'Kaartjes voor proefnotities en favoriete herkomsten.',
  'Decaf swap': 'Wissel je zak om voor cafeïnevrij zonder smaakverlies.',
  'Hand grinder': 'Maal je bonen vers, vlak voor het zetten.',
  'Ceramic mug': 'Een stevige mok voor elke nieuwe herkomst.',
  'Gooseneck kettle': 'Giet rustig en nauwkeurig voor een gelijkmatige extractie.',
  'Guatemala beans': 'Losse zak 250 g · chocolade en noten.',
  'Costa Rica beans': 'Losse zak 250 g · honing en citrus.',
  'Rwanda beans': 'Losse zak 250 g · rood fruit en bloemen.',
  'Sumatra beans': 'Losse zak 250 g · aards en kruidig.',
}

// Herkomst van de losse zakken: regio, hoogte, oogst, verwerking en een korte geschiedenis
const extraOrigins = {
  'Guatemala beans': {
    region: 'Huehuetenango',
    altitude: '1.500 – 2.000 m',
    harvest: 'december – maart',
    process: 'Gewassen',
    story:
      'Huehuetenango ligt hoog in de bergen, tegen de grens met Mexico. Warme, droge winden houden de koffiebomen vrij van vorst, zodat de bessen langzaam rijpen. Kleine families plukken ze met de hand. Dat geeft deze zak zijn zachte smaak van chocolade en noten.',
  },
  'Costa Rica beans': {
    region: 'Tarrazú',
    altitude: '1.200 – 1.900 m',
    harvest: 'november – februari',
    process: 'Honey',
    story:
      'Costa Rica plant al sinds het begin van de 19e eeuw koffie en staat bekend om zijn zorgvuldige verwerking. In Tarrazú drogen de boeren de bessen met een deel van het vruchtvlees er nog aan. Dit honey-proces geeft de zoete toets van honing en citrus.',
  },
  'Rwanda beans': {
    region: 'Kivumeer, West-Rwanda',
    altitude: '1.700 – 2.000 m',
    harvest: 'maart – juni',
    process: 'Gewassen',
    story:
      'Rwanda heet het land van duizend heuvels. De koffie komt van kleine boeren met vaak maar enkele honderden bomen, die hun bessen naar een gezamenlijk washing station brengen. Daar worden ze gesorteerd, gewassen en op verhoogde bedden gedroogd. Dat levert een helder profiel van rood fruit en bloemen.',
  },
  'Sumatra beans': {
    region: 'Noord-Sumatra, Mandheling',
    altitude: '750 – 1.500 m',
    harvest: 'najaar',
    process: 'Wet-hulled',
    story:
      'Op Sumatra pellen boeren de bessen vaak vlak na het plukken en halen ze het laatste laagje van de nog vochtige boon. Deze lokale methode heet giling basah. Ze geeft Sumatrakoffie zijn volle, aardse karakter en kruidige toets.',
  },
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
  extraOrigins,
  commitmentLabels,
  highlightLabels,
  highlightCards,
  boxTexts,
  specificationValues,
  reviewTexts,
  reviewUsers,
  translate,
}
