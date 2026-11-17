
<template>
  <!-- TOP SECTION: Steps -->
  <div class="bg-slate-50 pt-12 pb-6 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-7xl mx-auto text-center">
      
      <!-- Header -->
      <div class="mb-10">
        <span class="inline-block text-xs font-bold tracking-widest text-red-500 bg-red-50 px-3 py-1 rounded-full uppercase mb-3 shadow-sm">
          The Path to Eternal Life
        </span>
        <h2 class="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
          STEPS TO RECEIVE SALVATION
        </h2>
        <p class="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
          Follow these biblical steps to surrender your life to Jesus Christ and receive eternal life.
        </p>
      </div>

      <!-- Steps Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        <div 
          v-for="(step, index) in steps" 
          :key="index"
          class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100 flex flex-col justify-between relative text-left"
        >
          <!-- Step Number Badge -->
          <div class="absolute -top-3 -left-3 w-8 h-8 bg-red-600 text-white font-bold text-sm rounded-full flex items-center justify-center shadow-md">
            {{ step.number }}
          </div>

          <div>
            <!-- Image Container -->
            <div class="h-20 flex items-center justify-center mb-3">
              <img 
                :src="step.imageSrc" 
                :alt="step.title" 
                class="max-h-20 max-w-full object-contain"
              />
            </div>

            <!-- Title -->
            <h3 class="text-xs sm:text-sm font-bold text-slate-900 text-center mb-2 leading-snug uppercase tracking-wide">
              {{ step.title }}
            </h3>

            <!-- Description -->
            <p class="text-slate-600 text-sm text-center mb-6 leading-relaxed">
              {{ step.description }}
            </p>
          </div>

          <!-- Scripture Reference Badge -->
          <div class="text-center mt-auto">
            <span class="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
              {{ step.scripture }}
            </span>
          </div>

        </div>
      </div>

    </div>
  </div>

  <!-- MIDDLE SECTION: Acceptance Prayer -->
  <div class="bg-slate-50 pb-12 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-7xl mx-auto">
      <section class="bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-950 text-white sm:rounded-3xl p-8 sm:p-12 shadow-2xl border border-blue-900/40 relative z-10">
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

  <div class="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-white p-8 md:p-12">
        
        <!-- Column 1: Text Content (Black text, reduced write-up, no buttons) -->
        <div class="space-y-6">
            <span class="inline-block px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wider uppercase">
                WELCOME TO THE FAMILY OF GOD
            </span>
            
            <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-black leading-tight">
                Congratulations! You Are Now a Child of God
            </h1>
            
            <p class="text-slate-900 text-lg md:text=xl leading-relaxed">
                If you sincerely prayed that prayer and accepted Jesus Christ into your heart, the Bible says that old things have passed away and all things have become new. You have been born again into eternal life!
            </p>
        </div>

        <!-- Column 2: Image Column -->
        <div class="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 group">
            <img 
                src="/src/assets/images/jesus-welcome.png" 
                alt="Visual preview" 
                class="w-full h-auto object-cover transform group-hover:scale-105 transition duration-500"
            />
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

const steps = [
  {
    number: '01',
    title: 'Acknowledge Your Sin',
    description: "Realize that all have sinned and fallen short of God's holy standard.",
    scripture: 'Romans 3:23',
    imageSrc: '/src/assets/images/bible-icon.png'
  },
  {
    number: '02',
    title: 'Believe in Jesus Only',
    description: 'Trust that Jesus is the Son of God who died and rose for your sins.',
    scripture: 'John 3:16',
    imageSrc: '/src/assets/images/cross-icon.png'
  },
  {
    number: '03',
    title: 'Repent & Turn Away',
    description: 'Confess your sins to God and turn away from your old life of disobedience.',
    scripture: 'Acts 3:19',
    imageSrc: '/src/assets/images/prayer-icon.png'
  },
  {
    number: '04',
    title: 'Receive Him in Faith',
    description: 'Invite Jesus into your heart as your personal Lord and Savior today.',
    scripture: 'Romans 10:9',
    imageSrc: '/src/assets/images/love-icon.png'
  }
]
</script>

<style>
.congrats-section {
  background-image: url('/src/assets/images/congraguation-you- are a-christian.png');
}
</style>
