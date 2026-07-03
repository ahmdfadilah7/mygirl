<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import SectionHeader from './SectionHeader.vue'
import { config } from '../config.js'

const props = defineProps({
  active: { type: Boolean, default: false },
})

const now = ref(Date.now())
let timer = null

function parseLocalDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day, 0, 0, 0, 0)
}

const startDate = parseLocalDate(config.anniversaryDate)

const startLabel = startDate.toLocaleDateString('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const elapsed = computed(() => Math.max(0, now.value - startDate.getTime()))

const totalDays = computed(() => Math.floor(elapsed.value / 86400000))

const counters = computed(() => [
  { value: Math.floor((elapsed.value % 86400000) / 3600000), label: 'Jam' },
  { value: Math.floor((elapsed.value % 3600000) / 60000), label: 'Menit' },
])

watch(
  () => props.active,
  (val) => {
    if (val && !timer) {
      now.value = Date.now()
      timer = setInterval(() => { now.value = Date.now() }, 60000)
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="stage-content">
    <SectionHeader
      title="Waktu Bersama Kita"
      :subtitle="`Sejak ${startLabel} 💗`"
    />

    <div class="counter-total card">
      <p class="counter-total__value">{{ totalDays }}</p>
      <p class="counter-total__label">Total Hari</p>
    </div>

    <div class="counter-grid">
      <div
        v-for="item in counters"
        :key="item.label"
        class="card counter-card text-center"
      >
        <p class="counter-value">{{ item.value }}</p>
        <p class="counter-label">{{ item.label }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.counter-total {
  text-align: center;
  margin-bottom: 0.75rem;
  padding: 1.25rem 1rem;
}

.counter-total__value {
  font-size: clamp(2.5rem, 12vw, 3.5rem);
  font-weight: 700;
  color: #b83b6a;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.counter-total__label {
  font-size: 0.85rem;
  color: #c06080;
  margin-top: 0.35rem;
  font-weight: 600;
}

.counter-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.625rem;
  width: 100%;
  max-width: 16rem;
  margin-inline: auto;
}

@media (min-width: 640px) {
  .counter-grid {
    gap: 1rem;
  }
}

.counter-card {
  padding: 0.875rem 0.5rem;
  min-width: 0;
}

@media (min-width: 640px) {
  .counter-card {
    padding: 1.25rem 1rem;
  }
}

.counter-value {
  font-size: clamp(1.35rem, 5.5vw, 2.25rem);
  font-weight: 700;
  color: #b83b6a;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  white-space: nowrap;
}

.counter-label {
  font-size: 0.7rem;
  color: #c06080;
  margin-top: 0.25rem;
  font-weight: 600;
  line-height: 1.3;
}

@media (min-width: 640px) {
  .counter-label {
    font-size: 0.875rem;
  }
}
</style>
