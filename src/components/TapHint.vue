<template>
  <p class="tap-hint" aria-hidden="true">
    <span class="tap-hint__icon">👆</span>
    <span class="tap-hint__text">Ketuk untuk lanjut</span>
  </p>
</template>

<style scoped>
.tap-hint {
  position: fixed;
  bottom: 5.25rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 25;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  max-width: calc(100vw - 5rem);
  font-size: 0.72rem;
  color: #c06080;
  background: rgba(255, 255, 255, 0.82);
  padding: 0.45rem 0.875rem;
  border-radius: 1rem;
  border: 1px solid #f5d0dc;
  pointer-events: none;
  text-align: center;
  line-height: 1.35;
  animation: hint-pulse 2s ease-in-out infinite;
}

.tap-hint__icon {
  font-size: 0.9rem;
  animation: hint-bounce 1.5s ease-in-out infinite;
}

.tap-hint__text {
  white-space: normal;
}

@media (min-width: 640px) {
  .tap-hint {
    flex-direction: row;
    gap: 0.35rem;
    font-size: 0.8rem;
    border-radius: 9999px;
    padding: 0.4rem 1rem;
    bottom: 4.75rem;
  }
}

@media (min-width: 768px) {
  .tap-hint {
    bottom: 1.5rem;
    left: auto;
    right: 4.5rem;
    transform: none;
  }
}

@keyframes hint-pulse {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

@keyframes hint-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

@media (prefers-reduced-motion: reduce) {
  .tap-hint,
  .tap-hint__icon {
    animation: none;
    opacity: 0.9;
  }
}
</style>
