<script setup>
import IconCoffeeCup from './icons/IconCoffeeCup.vue'

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/nordhavncoffee/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/nordhavncoffee/' },
  { name: 'Facebook', href: 'https://www.facebook.com/ncrcoffee' },
]

const serviceLinks = [
  { name: 'Retourbeleid', href: 'https://nordhavncoffee.com/refusionspolitik/' },
  { name: 'Algemene voorwaarden', href: 'https://nordhavncoffee.com/handelsbetingelser/' },
  {
    name: 'Algemene voorwaarden - Abonnement',
    href: 'https://nordhavncoffee.com/handelsbetingelser-abonnement/',
  },
]

const badges = [
  { name: 'Branderij', href: 'https://www.findsmiley.dk/1387194' },
  { name: 'Café', href: 'https://www.findsmiley.dk/1458443' },
]

const contactDetails = [
  { label: 'Branderij & hoofdkantoor', text: 'Skudehavnsvej 13, 2150 Kopenhagen' },
  { label: 'Telefoon', text: '+45 30 55 90 80', href: 'tel:+4530559080' },
  { label: 'E-mail', text: 'Info@nordhavncoffee.com', href: 'mailto:Info@nordhavncoffee.com' },
  { label: 'BTW-nummer', text: 'DK-30493907' },
  { label: 'Coffee Room & Café', text: 'Georg Brandes Plads, 1307 Kopenhagen K' },
]
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__inner">
      <section class="column column--brand">
        <div class="logo">
          <IconCoffeeCup class="logo__icon" />
          <span class="logo__name">Roast Roulette</span>
        </div>
        <p class="brand__text">Elke maand een nieuwe herkomst aan je deur.</p>
      </section>

      <section class="column column--follow" aria-labelledby="footer-follow-us">
        <h2 id="footer-follow-us" class="column__title">Volg ons</h2>
        <ul class="list">
          <li v-for="link in socialLinks" :key="link.name">
            <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.name }}</a>
          </li>
        </ul>
      </section>

      <section class="column column--service" aria-labelledby="footer-customer-service">
        <h2 id="footer-customer-service" class="column__title">Klantenservice</h2>
        <ul class="list">
          <li v-for="link in serviceLinks" :key="link.name">
            <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.name }}</a>
          </li>
        </ul>
      </section>

      <ul class="badges" aria-label="Controlerapporten">
        <li v-for="badge in badges" :key="badge.name">
          <a class="badge" :href="badge.href" target="_blank" rel="noopener noreferrer">
            <span class="badge__label">
              <span class="badge__dot" aria-hidden="true"></span>
              Controlerapport
            </span>
            {{ badge.name }}
          </a>
        </li>
      </ul>

      <section class="column column--contact" aria-labelledby="footer-contact">
        <h2 id="footer-contact" class="column__title">Contact</h2>
        <dl class="contact">
          <div v-for="detail in contactDetails" :key="detail.label" class="contact__row">
            <dt class="contact__label">{{ detail.label }}</dt>
            <dd class="contact__text">
              <a v-if="detail.href" :href="detail.href">{{ detail.text }}</a>
              <template v-else>{{ detail.text }}</template>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  padding: var(--spacing-2xl) var(--spacing-md);
  background: var(--color-footer-bg);
  font-family: var(--font-family-body);
  color: var(--color-footer-text);
}

.app-footer__inner {
  display: grid;
  gap: var(--spacing-xl);
  max-width: var(--layout-content-max);
  margin-inline: auto;
}

.column {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.column--brand {
  gap: var(--spacing-md);
}

.column__title {
  margin: 0;
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
  color: var(--caramel-300);
}

/* Brand */
.logo {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.logo__icon {
  width: 2rem;
  height: 2rem;
}

.logo__name {
  font-family: var(--font-family-heading);
  font-size: 1.35rem;
  line-height: 1.15;
  white-space: nowrap;
}

.brand__text {
  margin: 0;
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
}

/* Link lists */
.list,
.badges {
  margin: 0;
  padding: 0;
  list-style: none;
}

.app-footer a {
  color: inherit;
  text-decoration: none;
}

.app-footer a:hover {
  text-decoration: underline;
}

.list a {
  display: flex;
  align-items: center;
  min-height: var(--layout-touch-min);
  font-size: var(--font-size-md);
  line-height: var(--font-line-height-md);
}

/* Badges */
.badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.badge {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-xs);
  font-size: var(--font-size-sm);
  line-height: var(--font-line-height-sm);
}

.badge__label {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-footer-badge);
  border-radius: var(--radius-sm);
}

.badge__dot {
  width: 1.125rem;
  height: 1.125rem;
  background: var(--green-400);
  border-radius: var(--radius-full);
}

/* Contact */
.contact {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin: 0;
}

.contact__row {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.contact__label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-sm);
}

.contact__text {
  margin: 0;
  font-size: var(--font-size-md);
  line-height: var(--font-line-height-md);
}

.contact__text a {
  display: inline-flex;
  align-items: center;
  min-height: var(--layout-touch-min);
}

/* Tablet: links en keurmerken links, contact rechts */
@media (min-width: 37.5rem) {
  .app-footer {
    padding-inline: var(--spacing-xl);
  }

  .app-footer__inner {
    grid-template-columns: repeat(4, 1fr);
    grid-template-areas:
      'brand brand contact contact'
      'follow service contact contact'
      'badges badges contact contact';
    grid-template-rows: auto auto 1fr;
    gap: var(--spacing-lg) var(--spacing-xl);
    align-items: start;
  }

  .column--brand {
    grid-area: brand;
  }

  .column--follow {
    grid-area: follow;
  }

  .column--service {
    grid-area: service;
  }

  .badges {
    grid-area: badges;
  }

  .column--contact {
    grid-area: contact;
  }
}

/* From 1024px: four columns side by side */
@media (min-width: 64rem) {
  .app-footer {
    padding: var(--spacing-2xl) var(--spacing-3xl);
  }

  .app-footer__inner {
    grid-template-columns: repeat(4, auto);
    grid-template-areas:
      'brand follow service contact'
      '. . badges contact';
    grid-template-rows: auto 1fr;
    justify-content: space-between;
    row-gap: var(--spacing-sm);
  }

  .logo {
    gap: 0.625rem;
  }

  .logo__icon {
    width: 3.5rem;
    height: 3.5rem;
  }

  .logo__name {
    font-size: 2.375rem;
    line-height: 2.75rem;
  }

  .list a,
  .contact__text a {
    min-height: 0;
  }
}

/* Mobiel (onder 600px): tekst gecentreerd, tablet blijft links */
@media (max-width: 37.4375rem) {
  .column,
  .badge,
  .contact__row {
    align-items: center;
    text-align: center;
  }

  .logo {
    align-self: stretch;
  }

  .list a,
  .badges,
  .badge__label,
  .contact__text a {
    justify-content: center;
  }
}
</style>
