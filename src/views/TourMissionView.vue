<template>
  <section class="bg-white py-10 px-6">
    <div class="max-w-6xl mx-auto space-y-16">
      
      

      <!-- Second Image Banner -->
      <div>
        <div class="relative rounded-3xl overflow-hidden shadow-2xl h-96 md:h-[550px] w-full">
          <img 
            src="/src/assets/images/50-states-tour-proclamation-jesus.png" 
            alt="50 States Tour Proclamation" 
            class="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- Mission Story & Conviction Section (Single Column Layout) -->
      <div class="w-full bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-700 p-8 md:p-12 space-y-8">
        
        <!-- Header / Badge -->
        <div>
            <span class="bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider py-1.5 px-4 rounded-full inline-block mb-4">
                50 States One Mission
            </span>
            <h1 class="text-3xl md:text-4xl font-extrabold text-white">Jesus Only To Salvation</h1>
        </div>

        <!-- Main Story Content -->
        <div class="space-y-6 text-slate-300 text-base md:text-lg leading-relaxed">
            <p>
                When I was praying, the Lord Jesus told me to visit the entire United States over three times. Our team already finished visiting all 50 states and even Canada! Now, we are on our second time visiting.
            </p>

            <p>
                Sometimes we face a lack of finances, and not all of our team members are available all the time, but the Lord always brings somebody new to fill in the space. Whenever our active member count reaches more than 15, we head out to take a trip to certain states. If the destination is closer to New York, we go by bus; otherwise, we fly by plane. While we are traveling on the bus, we constantly pray in tongues to ensure a safe trip and cover our journey in the Spirit.
            </p>

            <!-- Scripture Box -->
            <div class="bg-slate-900/60 border-l-4 border-blue-500 p-5 rounded-r-xl my-6">
                <p class="text-xs font-semibold text-blue-400 uppercase tracking-wide mb-1">Psalm 24:1 (America belongs to Jesus)</p>
                <p class="text-slate-100 italic">
                    "The earth is the Lord’s, and everything in it, the world, and all who live in it."
                </p>
            </div>
        </div>

        <!-- Conviction Box (Full Width) -->
        <div class="bg-slate-900/80 border border-slate-700 p-6 md:p-8 rounded-2xl shadow-inner space-y-4">
            <div class="inline-block bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider py-1 px-3 rounded-full">
                Our Conviction
            </div>
            <blockquote class="text-lg md:text-xl italic text-slate-100 leading-relaxed font-serif">
                "We are not tourists; we are ambassadors. We don't just visit a state; we take authority over its spiritual climate in the name of the King of Kings."
            </blockquote>
            <div class="pt-2">
                <p class="font-bold text-white text-base">Rev. Paul Kim</p>
                <p class="text-xs text-slate-400">Mission Leader</p>
            </div>
        </div>

        <!-- Footer / Call to Action -->
        <div class="pt-6 border-t border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p class="text-base font-medium text-slate-200">
                If you want to be involved in this mission and be part of our activities, please join us!
            </p>
            <button @click="handleJoinClick" class="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base py-3 px-8 rounded-xl shadow-lg transition duration-200 whitespace-nowrap">
                Join Us
            </button>
        </div>

      </div>

    </div>
<div class="max-w-6xl mt-10 mx-auto space-y-16">
<!-- Hero Banner with Background Image and Text Positioned at Right Side Top Corner -->
      <div>
        <div class="relative rounded-3xl overflow-hidden shadow-2xl h-96 md:h-[550px] w-full flex items-start justify-end p-8 md:p-12">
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
            <blockquote class="text-base md:text-lg italic text-gray-300 leading-relaxed font-serif border-r-4 border-blue-500 pr-4">
              "Every place that the sole of your foot will tread upon I have given to you, as I said to Moses."
              <span class="block mt-3 not-italic font-bold text-blue-400 text-sm font-sans">— JOSHUA 1:3</span>
            </blockquote>
          </div>
        </div>
      </div>

      <!-- Persuasive Details Grid -->
      <div class="grid grid-cols-1 mb-20 md:grid-cols-2 gap-12 items-start">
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
    </div>
  </section>
</template>

<script setup>
import { ShieldCheck, Flame } from 'lucide-vue-next';

const handleJoinClick = () => {
  alert('Thank you for your interest in joining Rev. Paul Kim\'s mission!');
};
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