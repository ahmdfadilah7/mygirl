<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  opened: { type: Boolean, default: false },
  partnerName: { type: String, default: '' },
})

const emit = defineEmits(['open'])

const isOpening = ref(false)

const burstHearts = [
  { id: 1, x: -60, y: -190, size: 18, delay: 0.35 },
  { id: 2, x: 55, y: -210, size: 22, delay: 0.45 },
  { id: 3, x: -75, y: -160, size: 16, delay: 0.5 },
  { id: 4, x: 70, y: -175, size: 20, delay: 0.4 },
  { id: 5, x: -35, y: -230, size: 14, delay: 0.55 },
  { id: 6, x: 30, y: -240, size: 24, delay: 0.38 },
  { id: 7, x: -90, y: -185, size: 15, delay: 0.48 },
  { id: 8, x: 85, y: -200, size: 17, delay: 0.42 },
]

const showBurst = computed(() => props.opened || isOpening.value)

function handleClick() {
  if (props.opened || isOpening.value) return
  isOpening.value = true
  emit('open')
  setTimeout(() => {
    isOpening.value = false
  }, 1400)
}
</script>

<template>
  <div class="gift-wrap" :class="{ 'gift-wrap--opened': opened }">
    <button
      type="button"
      class="gift-box"
      :class="{
        'gift-box--opening': isOpening,
        'gift-box--opened': opened,
      }"
      :aria-label="opened ? 'Kado sudah terbuka' : 'Ketuk untuk membuka kado'"
      :disabled="opened || isOpening"
      @click.stop="handleClick"
    >
      <!-- Floating love + name (above box, not clipped) -->
      <div
        class="gift-box__float-love"
        :class="{ 'gift-box__float-love--show': showBurst }"
        aria-hidden="true"
      >
        <svg class="gift-box__float-heart" viewBox="0 0 80 72" fill="none">
          <path
            d="M40 66 C18 48, 6 36, 6 22 C6 10, 15 2, 26 2 C33 2, 38 7, 40 13 C42 7, 47 2, 54 2 C65 2, 74 10, 74 22 C74 36, 62 48, 40 66Z"
            fill="#ff6b9d"
          />
          <path
            d="M40 66 C18 48, 6 36, 6 22 C6 10, 15 2, 26 2 C33 2, 38 7, 40 13 C42 7, 47 2, 54 2 C65 2, 74 10, 74 22 C74 36, 62 48, 40 66Z"
            fill="url(#heartShine)"
            opacity="0.35"
          />
          <defs>
            <linearGradient id="heartShine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff" />
              <stop offset="100%" stop-color="transparent" />
            </linearGradient>
          </defs>
        </svg>
        <p class="gift-box__float-name">{{ partnerName }}</p>
      </div>

      <svg
        class="gift-box__svg"
        viewBox="0 0 200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="boxBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f06a96" />
            <stop offset="100%" stop-color="#c44569" />
          </linearGradient>
          <linearGradient id="boxSide" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#d44d78" />
            <stop offset="100%" stop-color="#a83858" />
          </linearGradient>
          <linearGradient id="lidTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ff8fb3" />
            <stop offset="100%" stop-color="#e85d8f" />
          </linearGradient>
          <linearGradient id="ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ffd4e5" />
            <stop offset="50%" stop-color="#fff5f8" />
            <stop offset="100%" stop-color="#ffd4e5" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#c44569" flood-opacity="0.2" />
          </filter>
        </defs>

        <ellipse cx="100" cy="198" rx="62" ry="10" fill="#c44569" opacity="0.12" />

        <g filter="url(#softShadow)">
          <rect x="42" y="108" width="116" height="78" rx="4" fill="url(#boxBody)" />
          <polygon points="42,108 52,98 168,98 158,108" fill="url(#boxSide)" opacity="0.5" />
          <rect x="93" y="108" width="14" height="78" fill="url(#ribbon)" opacity="0.9" />
        </g>

        <!-- Glow from inside box when opening -->
        <ellipse
          class="gift-box__glow"
          :class="{ 'gift-box__glow--show': showBurst }"
          cx="100"
          cy="130"
          rx="40"
          ry="20"
          fill="#ff8fb3"
          opacity="0"
        />

        <g class="gift-box__lid" :class="{ 'gift-box__lid--open': showBurst }">
          <rect x="38" y="88" width="124" height="22" rx="3" fill="url(#lidTop)" />
          <polygon points="38,88 48,78 162,78 152,88" fill="#e85d8f" opacity="0.35" />
          <rect x="93" y="78" width="14" height="32" fill="url(#ribbon)" opacity="0.95" />
          <ellipse cx="82" cy="72" rx="16" ry="11" fill="#ff8fb3" />
          <ellipse cx="118" cy="72" rx="16" ry="11" fill="#ff8fb3" />
          <circle cx="100" cy="74" r="7" fill="#ffd4e5" />
          <path d="M100 81 C95 88, 88 92, 88 92" stroke="#ffd4e5" stroke-width="3" stroke-linecap="round" fill="none" />
          <path d="M100 81 C105 88, 112 92, 112 92" stroke="#ffd4e5" stroke-width="3" stroke-linecap="round" fill="none" />
        </g>
      </svg>

      <div class="gift-box__burst" :class="{ 'gift-box__burst--active': showBurst }">
        <svg
          v-for="heart in burstHearts"
          :key="heart.id"
          class="gift-box__burst-item"
          :style="{
            '--tx': `${heart.x}px`,
            '--ty': `${heart.y}px`,
            '--size': `${heart.size}px`,
            '--delay': `${heart.delay}s`,
          }"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="M12 21 C6 15, 2 11, 2 7 C2 4, 4 2, 7 2 C9 2, 11 3.5, 12 5.5 C13 3.5, 15 2, 17 2 C20 2, 22 4, 22 7 C22 11, 18 15, 12 21Z"
            fill="#ff6b9d"
          />
        </svg>
      </div>
    </button>

    <p v-if="!opened" class="gift-wrap__hint">
      <span class="gift-wrap__hint-icon">👆</span>
      Ketuk kotak kado untuk membuka
    </p>
    <p v-else class="gift-wrap__hint gift-wrap__hint--opened">
      <span>Untuk {{ partnerName }},</span>
      <span>dengan cinta 💕</span>
    </p>
  </div>
</template>

<style scoped>
.gift-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  transition: padding-top 0.5s ease;
}

.gift-wrap--opened {
  padding-top: clamp(5rem, 18vw, 8rem);
}

.gift-box {
  position: relative;
  width: min(240px, 68vw);
  aspect-ratio: 200 / 220;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  overflow: visible;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.2s ease;
}

.gift-box:not(:disabled):hover {
  transform: scale(1.03);
}

.gift-box:not(:disabled):active {
  transform: scale(0.97);
}

.gift-box--opened,
.gift-box--opening {
  cursor: default;
}

.gift-box__svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
  position: relative;
  z-index: 1;
}

/* Floating love above box */
.gift-box__float-love {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  pointer-events: none;
  opacity: 0;
  transform: translateX(-50%) translateY(10px) scale(0.2);
}

.gift-box__float-love--show {
  animation: float-love-rise 1.1s 0.35s cubic-bezier(0.34, 1.4, 0.64, 1) forwards;
}

.gift-box__float-heart {
  width: clamp(56px, 18vw, 80px);
  height: auto;
  filter: drop-shadow(0 4px 12px rgba(196, 69, 105, 0.35));
}

.gift-box__float-name {
  font-family: var(--font-display);
  font-size: clamp(0.8rem, 3.2vw, 1.25rem);
  color: #b83b6a;
  text-align: center;
  line-height: 1.35;
  max-width: min(220px, 78vw);
  padding: 0 0.75rem;
  text-shadow: 0 1px 8px rgba(255, 255, 255, 0.9);
  text-wrap: balance;
  white-space: normal;
}

@keyframes float-love-rise {
  0% {
    opacity: 0;
    transform: translateX(-50%) translateY(30px) scale(0.2);
  }
  50% {
    opacity: 1;
    transform: translateX(-50%) translateY(calc(-1 * clamp(175px, 48vw, 240px))) scale(1.15);
  }
  100% {
    opacity: 1;
    transform: translateX(-50%) translateY(calc(-1 * clamp(155px, 42vw, 210px))) scale(1);
  }
}

/* Idle wiggle */
.gift-box:not(.gift-box--opened):not(.gift-box--opening) .gift-box__lid {
  animation: lid-wiggle 2.5s ease-in-out infinite;
}

@keyframes lid-wiggle {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-2deg); }
  75% { transform: rotate(2deg); }
}

.gift-box__lid {
  transform-origin: 100px 98px;
  transition: transform 0.75s cubic-bezier(0.34, 1.2, 0.64, 1);
}

.gift-box__lid--open {
  transform: rotate(-108deg) translateY(-8px);
  animation: none;
}

.gift-box__glow {
  transition: opacity 0.4s ease;
}

.gift-box__glow--show {
  animation: glow-pulse 0.8s 0.3s ease-out forwards;
}

@keyframes glow-pulse {
  0% { opacity: 0; }
  40% { opacity: 0.5; }
  100% { opacity: 0; }
}

/* Burst hearts */
.gift-box__burst {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  overflow: visible;
}

.gift-box__burst-item {
  position: absolute;
  left: 50%;
  top: 26%;
  width: var(--size);
  height: var(--size);
  margin-left: calc(var(--size) / -2);
  margin-top: calc(var(--size) / -2);
  opacity: 0;
  transform: scale(0);
}

.gift-box__burst--active .gift-box__burst-item {
  animation: burst-fly 1.2s var(--delay) ease-out forwards;
}

@keyframes burst-fly {
  0% {
    opacity: 0;
    transform: scale(0) translate(0, 0);
  }
  25% {
    opacity: 1;
    transform: scale(1) translate(0, -10px);
  }
  100% {
    opacity: 0;
    transform: scale(0.5) translate(var(--tx), var(--ty));
  }
}

.gift-wrap__hint {
  font-size: 0.8rem;
  color: #c06080;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.35rem;
  text-align: center;
  max-width: 90vw;
  padding: 0 0.75rem;
  line-height: 1.45;
}

.gift-wrap__hint-icon {
  display: inline-block;
  animation: hint-bounce 1.5s ease-in-out infinite;
}

.gift-wrap__hint--opened {
  flex-direction: column;
  gap: 0.15rem;
  color: #b83b6a;
  font-family: var(--font-display);
  font-size: clamp(0.95rem, 3.2vw, 1.15rem);
  max-width: 88vw;
  padding: 0 1rem;
  line-height: 1.5;
  text-wrap: pretty;
}

@keyframes hint-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@media (prefers-reduced-motion: reduce) {
  .gift-box:not(.gift-box--opened) .gift-box__lid {
    animation: none;
  }

  .gift-box__lid--open {
    transform: rotate(-90deg);
    transition-duration: 0.2s;
  }

  .gift-box__float-love--show {
    animation: float-love-rise-reduced 0.3s 0.1s ease forwards;
  }

  @keyframes float-love-rise-reduced {
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(-160px) scale(1);
    }
  }

  .gift-box__burst-item {
    animation-duration: 0.2s !important;
  }

  .gift-wrap__hint-icon {
    animation: none;
  }
}
</style>
