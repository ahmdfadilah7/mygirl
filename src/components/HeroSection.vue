<script setup>
import { config } from '../config.js'
</script>

<template>
  <div class="stage-content text-center px-1">
    <p class="hero-eyebrow">
      Happy Mensiversary
    </p>
    <h1 class="hero-name">
      {{ config.partnerName }}
    </h1>
    <p class="hero-subtitle">
      {{ config.heroSubtitle }}
    </p>
  </div>
</template>

<style scoped>
.hero-eyebrow {
  color: #d4708f;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  line-height: 1.6;
  margin-bottom: 0.75rem;
  text-wrap: balance;
}

@media (min-width: 640px) {
  .hero-eyebrow {
    font-size: 0.875rem;
    letter-spacing: 0.2em;
  }
}

.hero-name {
  font-family: var(--font-display);
  font-size: clamp(1.65rem, 7.5vw, 4.5rem);
  color: #b83b6a;
  line-height: 1.2;
  margin-bottom: 1rem;
  padding: 0 0.25rem;
  text-wrap: balance;
}

.hero-subtitle {
  color: #7a4560;
  font-size: 0.9rem;
  line-height: 1.65;
  max-width: 22rem;
  margin-inline: auto;
  padding: 0 0.5rem;
  text-wrap: pretty;
}

@media (min-width: 640px) {
  .hero-subtitle {
    font-size: 1.05rem;
  }
}
</style>
