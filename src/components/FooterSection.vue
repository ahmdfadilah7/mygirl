<script setup>
import { config } from '../config.js'
</script>

<template>
  <div class="stage-content text-center px-2">
    <p class="footer-eyebrow">Selamanya milikmu,</p>
    <p class="footer-name">{{ config.partnerName }} 💕</p>
    <p class="footer-credit">
      Dibuat dengan cinta oleh {{ config.yourName }}
      <span class="footer-credit__dot">·</span>
      {{ new Date().getFullYear() }}
    </p>
  </div>
</template>

<style scoped>
.footer-eyebrow {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 5vw, 1.75rem);
  color: #c06080;
  line-height: 1.4;
  margin-bottom: 0.35rem;
}

.footer-name {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 6.5vw, 2.5rem);
  color: #b83b6a;
  line-height: 1.25;
  margin-bottom: 1rem;
  text-wrap: balance;
}

.footer-credit {
  font-size: 0.8rem;
  color: #c06080;
  line-height: 1.6;
  text-wrap: pretty;
}

.footer-credit__dot {
  display: inline-block;
  margin: 0 0.2rem;
}

@media (max-width: 380px) {
  .footer-credit__dot {
    display: none;
  }

  .footer-credit {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
}
</style>
