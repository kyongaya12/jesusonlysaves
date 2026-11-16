<script setup lang="ts">
import { useRouter } from 'vue-router'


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
    
   <header class="relative h-[380px] md:h-[550px] w-full bg-slate-900 overflow-hidden">
  <img src="/src/assets/images/jesus-proclamation.png" class="w-full h-full object-cover object-[center_35%] opacity-40" />
  <div class="absolute inset-0 flex flex-col justify-center items-center text-center p-6 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/40">
    <h1 class="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter italic">
      Manhattan Proclamation
    </h1>
    <div class="h-2 w-28 bg-red-600 my-4 mx-auto"></div>
    <p class="text-white font-bold uppercase tracking-[0.4em] text-xs sm:text-base md:text-lg">Jesus is the Only Way to Salvation</p>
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

      <!-- NEW SECTION: LEADERSHIP & SPIRITUAL TERRITORY -->
      <section class="bg-slate-50 rounded-[3rem] p-12 md:p-20 border border-slate-200">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="space-y-8 ">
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
   
<!-- ROW 2: Activities-->
      <section class="space-y-12 mt-24">
  <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto mb-16">
      <span class="inline-block bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
        Join Our Mission
      </span>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase italic">
        Our Activities & Outreach
      </h2>
      <p class="text-slate-600 mt-4 text-base sm:text-lg">
        All our members are volunteers from different nations. If you want to join what we believe, you are welcome to be part of the team!
      </p>
    </div>

    <!-- 4 Cards Grid with Clickable Links -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      
      <!-- Card 1: NYC Proclamation (Links to Home / NYC page) -->
      <a href="#home" onclick="alert('Navigating to Home / NYC Proclamation Page'); return false;" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          🗽
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          NYC Proclamation
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Saturdays: 10AM – 2PM
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Jesus proclamation in New York City every week.
        </p>
      </a>

  <!-- Card 2: 50 States Nation Tour (Links to tour page) -->
      <a href="#tour" onclick="alert('Navigating to 50 States Proclamation Tour Page'); return false;" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          🚐
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          50 States Tour
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Nationwide Mission
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Proclaiming Jesus across all 50 states (Tour starts at 15+ members).
        </p>
      </a>


      <!-- Card 3: Homeless Outreach (Links to homeless page) -->
      <a href="#homeless" onclick="alert('Navigating to Homeless Outreach Page'); return false;" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          🤝
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          Homeless Outreach
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Serving the Community
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Sharing the love of Christ and practical help with those in need.
        </p>
      </a>

    
      <!-- Card 4: Bible College (Links to bible college page) -->
      <a href="#bible-college" onclick="alert('Navigating to Bible College Page'); return false;" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          📖
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          Bible College
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Spiritual Growth
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Equipping believers with sound doctrine and the uncompromising Word of God.
        </p>
      </a>

    </div>

    <!-- Invitation Banner at Bottom -->
    <div class="mt-12 bg-slate-900 text-white rounded-3xl p-8 sm:p-10 text-center flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
      <div class="text-left space-y-1">
        <h4 class="text-xl font-bold uppercase tracking-wide">Join Our International Team</h4>
        <p class="text-slate-400 text-sm">Volunteers from different nations united by faith in Jesus only.</p>
      </div>
      <a href="#join" onclick="alert('Navigating to Why Jesus Only / Join Page'); return false;" class="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition shadow-md whitespace-nowrap">
        Get Involved Today
      </a>
    </div>

</section>


      <!-- ROW 2: GALLERY -->
      <section class="space-y-12 pt-12 mb-24">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Mission Gallery</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-0 gap-y-4 md:gap-6">
          <div v-for="(img, i) in photos" :key="i" class="w-full">
            <img :src="img" class="w-full h-auto block" />
          </div>
        </div>
      </section>

     
 


    </main>

    <!-- FOOTER -->
    <footer class="bg-slate-900 text-white pt-20 pb-10 px-6 mt-auto">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
        <div class="space-y-6 ">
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