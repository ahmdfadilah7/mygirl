<script setup>
import { ref } from 'vue'
import { config } from '../config.js'

const playing = ref(false)
const audioRef = ref(null)

async function toggleMusic() {
  const audio = audioRef.value
  if (!audio) return

  if (playing.value) {
    audio.pause()
    playing.value = false
    return
  }

  try {
    await audio.play()
    playing.value = true
  } catch {
    playing.value = false
  }
}
</script>

<template>
  <button
    class="music-btn"
    :class="{ 'music-btn--playing': playing }"
    :title="playing ? 'Matikan musik' : 'Putar musik'"
    :aria-label="playing ? 'Matikan musik' : 'Putar musik'"
    @click.stop="toggleMusic"
  >
    {{ playing ? '🎵' : '🔇' }}
  </button>

  <audio
    ref="audioRef"
    :src="config.backgroundMusic"
    loop
    preload="auto"
  />
</template>

<style scoped>
.music-btn {
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 30;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #f5d0dc;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(184, 59, 106, 0.1);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.music-btn:hover {
  box-shadow: 0 4px 12px rgba(184, 59, 106, 0.15);
}

.music-btn--playing {
  animation: music-pulse 1.5s ease-in-out infinite;
}

@keyframes music-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.06); }
}

@media (prefers-reduced-motion: reduce) {
  .music-btn--playing {
    animation: none;
  }
}
</style>
