<script setup>
defineProps({
  current: { type: Number, required: true },
  steps: { type: Array, required: true },
})

const emit = defineEmits(['go-to'])
</script>

<template>
  <nav class="nav-dots" aria-label="Navigasi halaman">
    <button
      v-for="(step, index) in steps"
      :key="step.id"
      :title="step.id"
      :aria-label="`Section ${index + 1}`"
      :aria-current="current === index ? 'true' : undefined"
      class="nav-dots__item"
      :class="{ 'nav-dots__item--active': current === index }"
      @click.stop="emit('go-to', index)"
    />
  </nav>
</template>

<style scoped>
.nav-dots {
  position: fixed;
  z-index: 30;
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #f5d0dc;
  border-radius: 9999px;
  box-shadow: 0 2px 12px rgba(184, 59, 106, 0.1);
  bottom: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
}

@media (min-width: 768px) {
  .nav-dots {
    flex-direction: column;
    bottom: auto;
    left: auto;
    right: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    padding: 0.75rem 0.5rem;
  }
}

.nav-dots__item {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background: #f0b8c8;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: background 0.2s ease, transform 0.2s ease;
}

.nav-dots__item:hover {
  background: #e85d8f;
}

.nav-dots__item--active {
  background: #c44569;
  transform: scale(1.3);
}
</style>
