n Steps Vue Template Component
<template>
  <div class="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-7xl mx-auto space-y-16">
      
      <!-- Salvation Steps Image -->
      <div class="flex justify-center">
        <img src="/src/assets/images/salvation-steps.png" alt="salvation steps" class="max-w-full h-auto rounded-2xl shadow-lg" />
      </div>

      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-14 space-y-4">
        <span class="inline-block bg-blue-100 text-blue-800 text-sm font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-2">
          The Path to Eternal Life
        </span>
        <h2 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight uppercase italic leading-tight">
          Steps to Receive Salvation
        </h2>
        <p class="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Follow these biblical steps to surrender your life to Jesus Christ and receive eternal life.
        </p>
      </div>
       
      <!-- Acceptance Prayer Section -->
      <section class="bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-950 text-white sm:rounded-3xl p-8 sm:p-12 shadow-2xl border border-blue-900/40">
        <div class="text-center max-w-3xl mx-auto space-y-6">
          
          <span class="inline-block bg-blue-600 text-white text-sm font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md">
            An Invitation to Receive Him Today
          </span>

          <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Acceptance Prayer
          </h2>

          <p class="text-slate-100 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-medium">
            If the Holy Spirit is speaking to your heart right now, do not wait. Open your heart and surrender your life to the true Savior in faith:
          </p>

          <div class="bg-white/10 p-8 rounded-2xl text-left text-base sm:text-lg leading-relaxed backdrop-blur-md border border-white/20 italic text-white shadow-inner">
            "Lord Father, I am a sinner. I believe that Jesus Christ paid the price for my sins on the cross. I will open the doors of my heart and receive Jesus as my Savior and Lord. From now on, I will live my life putting my trust in Jesus. In the name of Jesus. Amen"
          </div>

          <div class="pt-4">
            <button 
              @click="handlePrayerAction"
              :disabled="confirmed"
              :class="[
                'px-10 py-4 text-base sm:text-lg font-bold rounded-xl transition-all shadow-xl transform active:scale-95 cursor-pointer',
                confirmed ? 'bg-emerald-600 text-white cursor-default shadow-emerald-900/50' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/50 hover:shadow-blue-600/40'
              ]"
            >
              {{ buttonText }}
            </button>
          </div>

        </div>
      </section>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const buttonText = ref('I Have Prayed This Prayer')
const confirmed = ref(false)

const handlePrayerAction = () => {
  confirmed.value = true
  buttonText.value = 'Welcome to the Family of God! 🙏'
}
</script>

<style scoped>
</style>