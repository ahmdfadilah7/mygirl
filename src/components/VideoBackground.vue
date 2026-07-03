<script setup>
import { ref, onMounted } from 'vue'
import { config } from '../config.js'

const videoRef = ref(null)
const videoReady = ref(false)
const videoFailed = ref(false)

onMounted(async () => {
  const video = videoRef.value
  if (!video) return

  try {
    await video.play()
    videoReady.value = true
  } catch {
    videoFailed.value = true
  }
})

function onVideoError() {
  videoFailed.value = true
}

function onVideoPlaying() {
  videoReady.value = true
}
</script>

<template>
  <div class="video-bg" aria-hidden="true">
    <video
      v-show="!videoFailed"
      ref="videoRef"
      class="video-bg__video"
      :class="{ 'video-bg__video--ready': videoReady }"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      @error="onVideoError"
      @playing="onVideoPlaying"
    >
      <source :src="config.backgroundVideo" type="video/mp4" />
    </video>

    <div class="video-bg__fallback" :class="{ 'video-bg__fallback--show': videoFailed || !videoReady }">
      <div class="video-bg__glow video-bg__glow--top" />
      <div class="video-bg__glow video-bg__glow--bottom" />
    </div>

    <div class="video-bg__overlay" />
  </div>
</template>

<style scoped>
.video-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background: #fff0f5;
}

.video-bg__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 1s ease;
}

.video-bg__video--ready {
  opacity: 1;
}

.video-bg__fallback {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.8s ease;
  pointer-events: none;
}

.video-bg__fallback--show {
  opacity: 1;
}

.video-bg__glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
}

.video-bg__glow--top {
  width: 420px;
  height: 420px;
  top: -120px;
  right: -80px;
  background: #ffc8dd;
}

.video-bg__glow--bottom {
  width: 360px;
  height: 360px;
  bottom: -100px;
  left: -60px;
  background: #e8d5f2;
}

.video-bg__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(255, 245, 248, 0.72) 0%,
    rgba(255, 240, 245, 0.55) 50%,
    rgba(255, 245, 248, 0.78) 100%
  );
  pointer-events: none;
}
</style>
