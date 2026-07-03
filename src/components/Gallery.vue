<script setup>
import { ref } from 'vue'
import SectionHeader from './SectionHeader.vue'
import { config } from '../config.js'

const activeIndex = ref(null)

function toggleCard(i) {
  activeIndex.value = activeIndex.value === i ? null : i
}
</script>

<template>
  <div class="stage-content stage-content--wide">
    <SectionHeader
      title="Kenangan Indah"
      subtitle="Ketuk foto untuk lihat ceritanya 📷"
    />

    <div class="stage-scroll">
      <div class="gallery-grid">
        <button
          v-for="(item, i) in config.gallery"
          :key="i"
          type="button"
          class="card card--flush gallery-item"
          :class="{ 'gallery-item--active': activeIndex === i }"
          @click.stop="toggleCard(i)"
        >
          <img
            :src="item.src"
            :alt="item.caption"
            class="gallery-item__img"
            loading="lazy"
            decoding="async"
          />

          <div
            v-if="activeIndex === i"
            class="gallery-item__caption"
          >
            <p>{{ item.caption }}</p>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

@media (min-width: 640px) {
  .gallery-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.875rem;
  }
}

.gallery-item {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  cursor: pointer;
  border: none;
  text-align: left;
  background: #fff0f5;
}

.gallery-item--active {
  outline: 2px solid #e85d8f;
  outline-offset: 1px;
}

.gallery-item__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-item--active .gallery-item__img {
  transform: scale(1.03);
}

.gallery-item__caption {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.92);
  padding: 0.625rem 0.75rem;
  text-align: center;
  z-index: 1;
}

.gallery-item__caption p {
  color: #b83b6a;
  font-weight: 600;
  font-size: 0.75rem;
  line-height: 1.4;
  text-wrap: pretty;
}

@media (min-width: 640px) {
  .gallery-item__caption p {
    font-size: 0.875rem;
  }
}
</style>
