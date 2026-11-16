ent (Vue)
<template>
  <div class="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-7xl mx-auto space-y-12">
      
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-10">
        <span class="inline-block bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
          The Path to Eternal Life
        </span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase italic">
          Steps to Receive Salvation
        </h2>
        <p class="text-slate-600 mt-2 text-sm sm:text-base">
          Follow these biblical steps to surrender your life to Jesus Christ and receive eternal life.
        </p>
      </div>

      <!-- 4 Visual Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <!-- Step 1 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center font-black text-sm mb-4">
              01
            </div>
            <h3 class="font-bold text-slate-900 text-base mb-2">Acknowledge Your Sin</h3>
            <p class="text-slate-600 text-xs leading-relaxed">
              Realize that all have sinned and fallen short of God's holy standard.
            </p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-red-600">
            Romans 3:23
          </div>
        </div>

        <!-- Step 2 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center font-black text-sm mb-4">
              02
            </div>
            <h3 class="font-bold text-slate-900 text-base mb-2">Believe in Jesus Only</h3>
            <p class="text-slate-600 text-xs leading-relaxed">
              Trust that Jesus is the Son of God who died and rose for your sins.
            </p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-red-600">
            John 3:16
          </div>
        </div>

        <!-- Step 3 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center font-black text-sm mb-4">
              03
            </div>
            <h3 class="font-bold text-slate-900 text-base mb-2">Repent & Turn Away</h3>
            <p class="text-slate-600 text-xs leading-relaxed">
              Confess your sins to God and turn away from your old life of disobedience.
            </p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-red-600">
            Acts 3:19
          </div>
        </div>

        <!-- Step 4 -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div class="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center font-black text-sm mb-4">
              04
            </div>
            <h3 class="font-bold text-slate-900 text-base mb-2">Receive Him in Faith</h3>
            <p class="text-slate-600 text-xs leading-relaxed">
              Invite Jesus into your heart as your personal Lord and Savior today.
            </p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-red-600">
            Romans 10:9
          </div>
        </div>

      </div>

      <!-- Acceptance Prayer Section -->
      <section class="bg-gradient-to-br from-red-900 to-slate-900 text-white sm:rounded-2xl p-6 sm:p-8 shadow-xl">
        <div class="text-center max-w-2xl mx-auto space-y-4">
          <span class="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            An Invitation to Receive Him Today
          </span>
          <h2 class="text-2xl sm:text-3xl font-bold">Acceptance Prayer</h2>
          <p class="text-slate-200 text-sm">
            If the Holy Spirit is speaking to your heart right now, do not wait. Open your heart and surrender your life to the true Savior in faith:
          </p>

          <div class="bg-white/10 p-6 rounded-xl text-left text-sm sm:text-base leading-relaxed backdrop-blur-sm border border-white/20 italic">
            "Lord Father, I am a sinner. I believe that Jesus Christ paid the price for my sins on the cross. I will open the doors of my heart and receive Jesus as my Savior and Lord. From now on, I will live my life putting my trust in Jesus. In the name of Jesus. Amen"
          </div>

          <button 
            @click="handlePrayerAction"
            :disabled="confirmed"
            :class="[
              'mt-4 px-8 py-3 font-bold rounded-xl transition shadow-lg transform active:scale-95',
              confirmed ? 'bg-emerald-600 text-white cursor-default' : 'bg-red-600 hover:bg-red-700 text-white cursor-pointer'
            ]"
          >
            {{ buttonText }}
          </button>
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