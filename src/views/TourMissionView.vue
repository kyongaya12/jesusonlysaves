<template>
  <section class="bg-white py-20 px-6 border-t border-gray-100">
    <div class="max-w-5xl mx-auto">
      
       <!-- Top Image Section (Full Width) -->
   

       <!-- Hero Banner with Background Image and Text Positioned at Right Side Top Corner -->
      <div class="mb-16">
      <div class="relative rounded-3xl overflow-hidden shadow-2xl h-96 md:h-[450px] w-full flex items-start justify-end p-8 md:p-12">
        <!-- Background Image -->
        <img 
           src="/src/assets/images/reclaiming-territory.png" 
          alt="Reclaiming the Territory Background" 
          class="absolute inset-0 w-full h-full object-cover"
        />
        <!-- Dark Gradient Overlay for optimal text readability -->
        <div class="absolute inset-0 bg-gradient-to-l from-black/85 via-black/60 to-black/30"></div>

        <!-- Right Side Top Corner Text Content -->
        <div class="relative z-10 max-w-lg text-white text-right">
          <h2 class="text-3xl md:text-4xl font-black mb-4 tracking-tight leading-tight">
            Reclaiming the Territory
          </h2>
          <blockquote class="text-base md:text-lg italic text-gray-200 leading-relaxed font-serif border-r-4 border-blue-500 pr-4">
            "Every place that the sole of your foot will tread upon I have given to you, as I said to Moses."
            <span class="block mt-3 not-italic font-bold text-blue-400 text-sm font-sans">— JOSHUA 1:3</span>
          </blockquote>
        </div>
      </div></div>

      
     

      <!-- Persuasive Details Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <!-- Left Side: Territorial Spirits -->
        <div class="space-y-6">
          <div class="flex items-center gap-4">
            <div class="bg-blue-600 p-3 rounded-xl shadow-lg">
              <ShieldCheck class="w-6 h-6 text-white" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900">Breaking Territorial Spirits</h3>
          </div>
          <p class="text-gray-700 text-lg leading-relaxed">
            We believe that cities and states are not just physical locations, but spiritual territories. Over time, "territorial spirits" can establish strongholds of addiction, pride, and darkness. 
          </p>
          <p class="text-gray-700 text-lg leading-relaxed">
            By physically entering all 50 states, we are engaging in <strong>Spiritual Mapping</strong>. We stand on the land to bind the influence of the enemy and loose the peace of God, reclaiming the atmosphere for the Kingdom of Heaven.
          </p>
        </div>

        <!-- Right Side: Purification -->
        <div class="space-y-6">
          <div class="flex items-center gap-4">
            <div class="bg-blue-600 p-3 rounded-xl shadow-lg">
              <Flame class="w-6 h-6 text-white" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900">Purification in Jesus' Name</h3>
          </div>
          <p class="text-gray-700 text-lg leading-relaxed">
            When we proclaim the name of <strong>Jesus Only</strong>, we are releasing a spiritual frequency that purifies the soil. Scripture teaches that the land itself can be defiled by sin, but it can also be healed through repentance and proclamation.
          </p>
          <p class="text-gray-700 text-lg leading-relaxed">
            As we tour the nation for the second time, our goal is to <strong>purify the gates</strong> of every state. We declare that every territory we touch is now guided toward the Lord Jesus Christ, making a way for a Great Awakening across America.
          </p>
        </div>
      </div>

       <div class="mb-16 mt-16">
      <div class="relative rounded-3xl overflow-hidden shadow-2xl h-96 md:h-[450px] w-full flex items-start justify-end p-8 md:p-12">
        <!-- Background Image -->
        <img 
           src="/src/assets/images/50-states-tour-proclamation-jesus.png" 
          alt="Reclaiming the Territory Background" 
          class="absolute inset-0 w-full h-full object-cover"
        />
       

       
      </div></div>

      <!-- Persuasive Quote Box -->
      <div class="bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div class="relative z-10">
          <h4 class="text-blue-400 font-bold uppercase tracking-widest mb-4">Our Conviction</h4>
          <p class="text-2xl md:text-3xl font-medium leading-tight mb-8">
            "We are not tourists; we are ambassadors. We don't just visit a state; we take authority over its spiritual climate in the name of the King of Kings."
          </p>
          <div class="flex items-center gap-4">
            <div class="w-12 h-1 bg-blue-500"></div>
            <span class="text-lg font-bold tracking-wide">Rev. Paul Kim</span>
          </div>
        </div>
        <!-- Decorative Icon in background -->
        <MapPin class="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 rotate-12" />
      </div>

    </div>
  </section>
</template>

<script setup>
import { ShieldCheck, Flame, MapPin } from 'lucide-vue-next';
</script>

<style scoped>
section {
  animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
