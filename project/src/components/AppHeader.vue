<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import IconKoffiekopje from './icons/IconKoffiekopje.vue'
import IconMandje from './icons/IconMandje.vue'
import IconMenu from './icons/IconMenu.vue'
import ThemeToggle from './ThemeToggle.vue'
import useTheme from '../composables/useTheme'

const { theme, toggleTheme } = useTheme()
const menuOpen = ref(false)
const menuButton = ref(null)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

function closeMenuWithEscape() {
  if (!menuOpen.value) return
  closeMenu()
  menuButton.value.focus()
}
</script>

<template>
  <header class="app-header" @keydown.esc="closeMenuWithEscape">
    <div class="app-header__inner">
      <RouterLink
        to="/"
        class="logo"
        aria-label="Roast Roulette, naar het overzicht"
        @click="closeMenu"
      >
        <IconKoffiekopje class="logo__icoon" />
        <span class="logo__naam">Roast Roulette</span>
      </RouterLink>

      <nav id="hoofdmenu" class="menu" :class="{ 'menu--open': menuOpen }" aria-label="Hoofdmenu">
        <RouterLink to="/" class="menu__link" @click="closeMenu">Shop</RouterLink>
        <RouterLink to="/winkelmandje" class="menu__link" @click="closeMenu">
          Winkelmandje
        </RouterLink>
      </nav>

      <div class="acties">
        <ThemeToggle :model-value="theme" @update:model-value="toggleTheme" />
        <RouterLink
          to="/winkelmandje"
          class="mandje-knop"
          aria-label="Mijn mandje"
          @click="closeMenu"
        >
          <span class="mandje-knop__tekst">Mijn mandje</span>
          <IconMandje class="mandje-knop__icoon" />
        </RouterLink>
        <button
          ref="menuButton"
          class="menu-knop"
          type="button"
          aria-controls="hoofdmenu"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? 'Sluit het menu' : 'Open het menu'"
          @click="toggleMenu"
        >
          <IconMenu />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: relative;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg-page);
  border-bottom: var(--border-width-thin) solid var(--color-border-default);
  font-family: var(--font-family-body);
  color: var(--color-text-primary);
}

.app-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  max-width: var(--layout-content-max);
  min-height: 3rem;
  margin-inline: auto;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-brand-logo);
  text-decoration: none;
}

.logo__icoon {
  width: 2rem;
  height: 2rem;
}

.logo__naam {
  font-family: var(--font-family-heading);
  font-size: 1.35rem;
  line-height: 1.15;
  white-space: nowrap;
}

/* Links: op mobiel een uitklapmenu */
.menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  flex-direction: column;
  padding: var(--spacing-sm) var(--spacing-md) var(--spacing-md);
  background: var(--color-bg-surface);
  border-bottom: var(--border-width-thin) solid var(--color-border-default);
}

.menu--open {
  display: flex;
}

.menu__link {
  display: flex;
  align-items: center;
  min-height: var(--layout-touch-min);
  font-size: var(--font-size-md);
  line-height: var(--font-line-height-md);
  color: var(--color-text-primary);
  text-decoration: none;
}

.menu__link:hover {
  color: var(--color-brand-accent);
}

.menu__link.router-link-exact-active {
  text-decoration: underline;
  text-decoration-color: var(--color-brand-accent);
  text-decoration-thickness: var(--border-width-medium);
  text-underline-offset: 0.4em;
}

/* Knoppen rechts */
.acties {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.mandje-knop {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--layout-touch-min);
  height: var(--layout-touch-min);
  background: var(--color-brand-primary);
  border-radius: var(--radius-full);
  color: var(--color-text-inverse);
  text-decoration: none;
}

.mandje-knop__tekst {
  display: none;
}

.menu-knop {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--layout-touch-min);
  height: var(--layout-touch-min);
  padding: 0;
  background: none;
  border: 0;
  color: var(--color-text-primary);
  cursor: pointer;
}

/* Vanaf 1024 px: links in de balk, geen menuknop */
@media (min-width: 64rem) {
  .app-header {
    padding: var(--spacing-md) var(--spacing-3xl);
    background: var(--color-bg-surface);
  }

  .logo {
    gap: 0.625rem;
  }

  .logo__icoon {
    width: 3.5rem;
    height: 3.5rem;
  }

  .logo__naam {
    font-size: 2.375rem;
    line-height: 2.75rem;
  }

  .menu {
    position: static;
    display: flex;
    flex-direction: row;
    gap: var(--spacing-xl);
    padding: 0;
    background: none;
    border: 0;
  }

  .mandje-knop {
    gap: var(--spacing-sm);
    width: auto;
    padding: 0 var(--spacing-md);
  }

  .mandje-knop__tekst {
    display: inline;
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    line-height: var(--font-line-height-xs);
    letter-spacing: 0.04em;
  }

  .mandje-knop__icoon {
    display: none;
  }

  .menu-knop {
    display: none;
  }
}
</style>
