<script setup>
import SectionHeader from './SectionHeader.vue'
import { config } from '../config.js'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
</script>

<template>
  <div class="stage-content">
    <SectionHeader
      title="Cerita Kita"
      subtitle="Setiap momen adalah bab favoritku 📖"
    />

    <div class="stage-scroll space-y-3">
      <article
        v-for="item in config.milestones"
        :key="item.title"
        class="card timeline-card"
      >
        <span class="timeline-emoji">{{ item.emoji }}</span>
        <div class="timeline-body">
          <h3 class="timeline-title">{{ item.title }}</h3>
          <p class="timeline-date">{{ formatDate(item.date) }}</p>
          <p class="timeline-desc">{{ item.desc }}</p>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.timeline-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .timeline-card {
    flex-direction: row;
    align-items: flex-start;
    text-align: left;
    gap: 1rem;
  }
}

.timeline-emoji {
  font-size: 1.75rem;
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff0f5;
  border-radius: 0.875rem;
}

.timeline-body {
  min-width: 0;
  width: 100%;
}

.timeline-title {
  font-weight: 600;
  color: #b83b6a;
  font-size: 1rem;
  line-height: 1.35;
  text-wrap: pretty;
}

@media (min-width: 640px) {
  .timeline-title {
    font-size: 1.125rem;
  }
}

.timeline-date {
  color: #d4708f;
  font-size: 0.75rem;
  margin-top: 0.2rem;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.timeline-desc {
  color: #7a4560;
  font-size: 0.875rem;
  line-height: 1.6;
  text-wrap: pretty;
}
</style>
