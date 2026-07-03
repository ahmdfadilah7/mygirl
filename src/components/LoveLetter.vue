<script setup>
import { ref, watch } from 'vue'
import SectionHeader from './SectionHeader.vue'
import { config } from '../config.js'

const props = defineProps({
  active: { type: Boolean, default: false },
})

const displayedText = ref('')
const isComplete = ref(false)
let started = false

watch(
  () => props.active,
  (val) => {
    if (val && !started) {
      started = true
      displayedText.value = config.loveLetter
      isComplete.value = true
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="stage-content">
    <SectionHeader
      title="Surat Cinta"
      subtitle="Dari hatiku, untukmu 💌"
    />

    <div class="card stage-scroll">
      <p class="font-display text-xl text-[#d4708f] mb-5">
        Untuk {{ config.partnerName }},
      </p>
      <p class="text-[#7a4560] leading-[1.8] whitespace-pre-line text-sm md:text-base">
        {{ displayedText }}
      </p>
      <p v-if="isComplete" class="mt-6 text-center text-2xl">💕</p>
    </div>
  </div>
</template>
