<script setup lang="ts">
import { useRouter } from 'vue-router'
import SalvationSteps from './SalvationSteps.vue'

const router = useRouter()
const goToSupport = () => router.push('/support')

// Using relative paths to your images folder as seen in your sidebar
const photos = [
  "/src/assets/images/jesus1.jpg",
  "/src/assets/images/jesus2.jpg",
  "/src/assets/images/jesus3.jpg",
  "/src/assets/images/jesus4.jpg",
  "/src/assets/images/jesus5.jpg",
  "/src/assets/images/jesus6.jpg",
  "/src/assets/images/jesus7.jpg",
  "/src/assets/images/jesus8.jpg"
]
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
  
     <!-- HERO -->
    
     <header class="relative h-[400px] md:h-[500px] w-full bg-slate-900 overflow-hidden">
      <img src="/src/assets/images/jesus5.jpg" class="w-full h-full object-cover object-[center_40%] opacity-30" />
      <div class="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
        <h1 class="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic">
          Manhattan Proclamation
        </h1>
        <div class="h-2 w-32 bg-red-600 my-6 mx-auto"></div>
        <p class="text-white font-bold uppercase tracking-[0.5em] text-sm md:text-xl">Jesus is the Only Way to Salvation</p>
      </div>

      
    </header>

    <!-- MAIN CONTENT -->
  
     <!-- px-0 on mobile, px-6 on desktop -->
<main class="max-w-7xl mx-auto px-0 md:px-6 space-y-12 flex-grow w-full">
 
      <!-- ROW 1: BELIEFS -->
      <section class="space-y-12 mt-24">

      
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">What We Believe</h2>
          <div class="h-1 w-20 bg-red-600 mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
         <div class="space-y-8 text-center lg:text-left px-4 md:px-0">
            <h3 class="text-3xl font-black uppercase text-slate-800 italic">The Only Mediator</h3>
            <p class="text-xl text-slate-600 leading-relaxed">
              We believe that <strong class="text-slate-900 underline decoration-red-600 decoration-4">Jesus Christ</strong> is the only path to the salvation of the soul. 
            </p>
            <div class="p-6 bg-slate-50 rounded-2xl border-l-8 border-red-600">
              <p class="font-bold text-slate-800">
                There is no other god, and no other name by which man can be saved.
              </p>
            </div>
          </div>

          <div class="bg-slate-900 text-white p-10 md:p-16 rounded-none md:rounded-[3rem] shadow-2xl relative">
            <p class="text-2xl md:text-4xl leading-tight font-serif italic relative z-10">
              "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
            </p>
            <p class="mt-8 font-black text-red-500 uppercase tracking-[0.4em] relative z-10">— JOHN 3:16</p>
          </div>
                   
        </div>
      </section>
    <SalvationSteps />
      <!-- ROW 2: GALLERY -->
      <section class="space-y-12 pt-0">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Mission Gallery</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-0 gap-y-4 md:gap-6">
          <div v-for="(img, i) in photos" :key="i" class="w-full">
            <img :src="img" class="w-full h-auto block" />
          </div>
        </div>
      </section>

      <!-- ROW 3: ACTIVITIES -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 text-center">
          <div class="text-4xl mb-4">🕒</div>
          <h3 class="text-2xl font-black uppercase mb-4">Outreach</h3>
          <p class="text-slate-900 font-black">Saturdays: 10AM – 1PM</p>
          <p class="text-slate-500 text-sm">Penn Station Area, NYC</p>
        </div>
        <div class="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 text-center">
          <div class="text-4xl mb-4">👕</div>
          <h3 class="text-2xl font-black uppercase mb-4">Uniforms</h3>
          <p class="text-red-600 font-black italic">Free Jacket & Hat</p>
          <p class="text-slate-400 text-[10px] mt-4 uppercase">Provided for consistent team participation</p>
        </div>
        <div class="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 text-center">
          <div class="text-4xl mb-4">🚐</div>
          <h3 class="text-2xl font-black uppercase mb-4">50 States</h3>
          <p class="text-slate-600">Tour starts at 15+ members.</p>
        </div>
      </section>

 <!-- NEW SECTION: LEADERSHIP & SPIRITUAL TERRITORY -->
      <section class="bg-slate-50 rounded-[3rem] p-12 md:p-20 border border-slate-200">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="space-y-8">
            <div class="inline-block bg-red-600 text-white px-4 py-1 rounded-lg text-xs font-black uppercase tracking-widest">
              Mission Leadership
            </div>
            <h2 class="text-4xl md:text-5xl font-black uppercase tracking-tighter italic leading-none">
              Led by Korean <br/>
              <span class="text-red-600">Rev. Paul Kim</span>
            </h2>
            <p class="text-xl text-slate-600 leading-relaxed">
              This proclamation mission is a global effort. We stand together with believers from <strong class="text-slate-900">all nations</strong> who confess Jesus Christ as Lord.
            </p>
          </div>
          
          <div class="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100 space-y-6">
            <div class="text-3xl">🕊️</div>
            <h3 class="text-2xl font-black uppercase italic">Join the Spiritual Territory</h3>
            <p class="text-slate-600 leading-relaxed">
              We invite you to join our team in this spiritual journey. Together, we pray and act so that <strong class="text-red-600">God's blessing</strong> flows through New York City and across the entire United States.
            </p>
            <button class="w-full bg-slate-900 text-white font-black py-4 rounded-xl uppercase tracking-widest hover:bg-red-600 transition-colors">
              Connect with the Team
            </button>
          </div>
        </div>
      </section>


    </main>

    <!-- FOOTER -->
    <footer class="bg-slate-900 text-white pt-20 pb-10 px-6 mt-auto">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
        <div class="space-y-6">
          <div class="font-black text-2xl italic uppercase">Proclamation <span class="text-red-600">NYC</span></div>
          <p class="text-slate-400 text-sm">Jesus is the only way to salvation.</p>
        </div>
        <div class="space-y-4 text-sm text-slate-300">
          <p>📍 Penn Station Area, Manhattan, NY</p>
          <p>✉️ mission@proclamationnyc.org</p>
          <p>📞 (Contact Team Leader)</p>
        </div>
        <div class="flex gap-6 text-slate-400 font-bold uppercase text-xs tracking-widest">
          <span class="hover:text-white cursor-pointer">Instagram</span>
          <span class="hover:text-white cursor-pointer">Facebook</span>
        </div>
      </div>
      <div class="max-w-7xl mx-auto pt-10 flex justify-between text-slate-500 text-[10px] uppercase tracking-[0.3em]">
        <p>© 2026 Manhattan Proclamation Missionary Team</p>
        <p>Jesus is Lord</p>
      </div>
    </footer>

  </div>
</template>