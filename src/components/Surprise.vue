<script setup>
import { ref } from 'vue'
import SectionHeader from './SectionHeader.vue'
import GiftBox from './GiftBox.vue'
import { config } from '../config.js'

const opened = ref(false)
const showMessage = ref(false)
const currentReason = ref(0)

async function fireConfetti() {
  const { default: confetti } = await import('canvas-confetti')
  confetti({
    particleCount: 50,
    spread: 70,
    origin: { y: 0.55 },
    colors: ['#ff6b9d', '#ffb6c1', '#c44569', '#e84393'],
  })
}

function onGiftOpen() {
  opened.value = true
  fireConfetti()
  setTimeout(() => {
    showMessage.value = true
  }, 900)
}

function nextReason() {
  currentReason.value = (currentReason.value + 1) % config.reasons.length
  fireConfetti()
}
</script>

<template>
  <div class="stage-content">
    <SectionHeader
      title="Kejutan!"
      subtitle="Buka kadonya dulu ya ✨"
    />

    <GiftBox
      :opened="opened"
      :partner-name="config.partnerName"
      @open="onGiftOpen"
    />

    <Transition name="message">
      <div v-if="showMessage" class="surprise-message">
        <div class="card text-left" @click.stop>
          <p class="text-[#d4708f] text-sm mb-3">Alasan aku sayang kamu:</p>
          <p class="reason-text">
            {{ config.reasons[currentReason] }}
          </p>
          <p class="text-[#c9a0b0] text-xs mt-5 text-center">
            {{ currentReason + 1 }} / {{ config.reasons.length }}
          </p>
        </div>

        <button class="btn-primary btn-primary--block mt-5" @click.stop="nextReason">
          Lihat alasan lain 💕
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.surprise-message {
  margin-top: 1.5rem;
  width: 100%;
  text-align: center;
}

.reason-text {
  font-family: var(--font-display);
  font-size: clamp(1.05rem, 4.5vw, 1.5rem);
  color: #b83b6a;
  line-height: 1.45;
  min-height: 3rem;
  text-wrap: pretty;
}

.btn-primary--block {
  width: 100%;
  max-width: 18rem;
  margin-inline: auto;
}

.message-enter-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.message-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
</style>
