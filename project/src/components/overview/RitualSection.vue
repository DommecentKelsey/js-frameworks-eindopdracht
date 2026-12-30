<script setup>
import vReveal from '../../directives/reveal'
</script>

<template>
  <section class="split split--ritual" aria-labelledby="ritual-title">
    <img
      class="split__photo"
      src="/afbeeldingen/pour-over.jpg"
      alt="Koffie die door een keramische pour-over houder in een glazen kan druppelt"
      loading="lazy"
      width="960"
      height="1280"
    />
    <div v-reveal class="split__text split__text--green">
      <p class="eyebrow eyebrow--green">HET VERHAAL ACHTER JE KOP</p>
      <h2 id="ritual-title" class="section-title section-title--large">
        Een ritueel om te bewaren.
      </h2>
      <p class="lead">
        In elke box zitten proefnotities, het verhaal van de producent en brewtips. Zo proef je niet
        alleen een nieuwe herkomst, je leert ook de boer erachter kennen.
      </p>
      <a
        class="text-link"
        href="https://nordhavncoffee.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Direct van de boer <span aria-hidden="true">→</span>
      </a>
    </div>
  </section>
</template>

<style scoped></style>
