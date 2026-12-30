<script setup>
import vReveal from '../../directives/reveal'
</script>

<template>
  <section id="box" class="split split--unboxing" aria-labelledby="unboxing-title">
    <div v-reveal class="split__text split__text--sand">
      <p class="eyebrow">WAT ZIT ER IN DE BOX?</p>
      <h2 id="unboxing-title" class="section-title section-title--large">
        Elke maand een kleine verrassing.
      </h2>
      <ul class="points">
        <li class="point">
          <span class="point__dot" aria-hidden="true"></span>
          <div>
            <h3 class="point__title">Verse koffie</h3>
            <p class="point__text">
              Single origin zakken van 250 g, geroost binnen 7 dagen voor verzending.
            </p>
          </div>
        </li>
        <li class="point">
          <span class="point__dot" aria-hidden="true"></span>
          <div>
            <h3 class="point__title">Proefnotities</h3>
            <p class="point__text">Weet wat je kunt proeven, van floraal tot cacao.</p>
          </div>
        </li>
        <li class="point">
          <span class="point__dot" aria-hidden="true"></span>
          <div>
            <h3 class="point__title">Het verhaal van de producent</h3>
            <p class="point__text">Leer de boerderij en de mensen erachter kennen.</p>
          </div>
        </li>
        <li class="point">
          <span class="point__dot" aria-hidden="true"></span>
          <div>
            <h3 class="point__title">Brewtips</h3>
            <p class="point__text">Zo haal je het beste uit elke herkomst.</p>
          </div>
        </li>
      </ul>
    </div>
    <img
      class="split__photo"
      src="/afbeeldingen/unboxing.jpg"
      alt="Open koffiebox met twee zakken koffie, proefkaartjes en koffiebonen"
      loading="lazy"
      width="1280"
      height="960"
    />
  </section>
</template>

<style scoped>
.points {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.point {
  display: flex;
  gap: var(--spacing-md);
}

.point__dot {
  flex-shrink: 0;
  width: 0.75rem;
  height: 0.75rem;
  margin-top: var(--spacing-sm);
  background: var(--color-brand-accent);
  border-radius: var(--radius-full);
}

.point__title {
  margin: 0 0 var(--spacing-xs);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--font-line-height-lg);
}

.point__text {
  margin: 0;
  color: var(--color-text-secondary);
}

@media (max-width: 63.9375rem) {
  .point {
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-sm);
    text-align: center;
  }

  .point__dot {
    margin-top: 0;
  }
}
</style>
