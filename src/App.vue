<script setup>
import { ref, computed } from 'vue'
import VideoBackground from './components/VideoBackground.vue'
import NavDots from './components/NavDots.vue'
import TapHint from './components/TapHint.vue'
import MusicPlayer from './components/MusicPlayer.vue'
import HeroSection from './components/HeroSection.vue'
import LoveCounter from './components/LoveCounter.vue'
import Timeline from './components/Timeline.vue'
import LoveLetter from './components/LoveLetter.vue'
import Gallery from './components/Gallery.vue'
import Surprise from './components/Surprise.vue'
import FooterSection from './components/FooterSection.vue'

const steps = [
  { id: 'hero', component: HeroSection },
  { id: 'counter', component: LoveCounter },
  { id: 'timeline', component: Timeline },
  { id: 'letter', component: LoveLetter },
  { id: 'gallery', component: Gallery },
  { id: 'surprise', component: Surprise },
  { id: 'footer', component: FooterSection },
]

const currentStep = ref(0)
const isTransitioning = ref(false)

const canAdvance = computed(() => currentStep.value < steps.length - 1 && !isTransitioning.value)
const currentComponent = computed(() => steps[currentStep.value].component)

function nextStep() {
  if (!canAdvance.value) return
  isTransitioning.value = true
  currentStep.value += 1
  setTimeout(() => {
    isTransitioning.value = false
  }, 480)
}

function goToStep(index) {
  if (index === currentStep.value || isTransitioning.value) return
  isTransitioning.value = true
  currentStep.value = index
  setTimeout(() => {
    isTransitioning.value = false
  }, 480)
}
</script>

<template>
  <div class="app-shell">
    <VideoBackground />

    <main class="stage" @click="nextStep">
      <Transition name="section-fade" mode="out-in">
        <component
          :is="currentComponent"
          :key="steps[currentStep].id"
          :active="true"
          class="stage__panel"
        />
      </Transition>
    </main>

    <TapHint v-if="canAdvance" />
    <NavDots
      :current="currentStep"
      :steps="steps"
      @go-to="goToStep"
    />
    <MusicPlayer />
  </div>
</template>
