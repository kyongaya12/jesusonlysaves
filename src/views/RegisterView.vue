script setup lang="ts">
import { MapPin, Clock, Calendar, Heart, Shirt, Truck, BookOpen, Image as ImageIcon, ChevronRight, Quote, Mail, Phone, Instagram, Facebook } from '@lucide/vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goToSupport = () => router.push('/support')

const photos = [
  "https://images.unsplash.com/photo-1532960401447-7dd05bef20b0?q=80&w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1527605156690-cdc4e74abc00?q=80&w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1555109307-f7d9da25c244?q=80&w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1490644659564-d4d9f194c8a8?q=80&w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1506751470038-e579eb91f719?q=80&w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1534430480872-3498386e7a55?q=80&w=400&h=400&fit=crop"
]
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 font-sans flex flex-col">
    
    <!-- HEADER / NAVIGATION -->
    <nav class="bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <div class="flex flex-col">
        <span class="font-black text-xl tracking-tighter uppercase italic leading-none">
          Proclamation <span class="text-red-600">NYC</span>
        </span>
        <span class="text-[10px] uppercase tracking-widest font-bold text-slate-400">Missionary Team</span>
      </div>
      
      <div class="flex items-center gap-6">
        <div class="hidden md:flex gap-6 text-xs font-black uppercase tracking-widest text-slate-600">
          <a href="#" class="hover:text-red-600">Beliefs</a>
          <a href="#" class="hover:text-red-600">Gallery</a>
          <a href="#" class="hover:text-red-600">Activities</a>
        </div>
        <button @click="goToSupport" class="flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-full text-sm font-black hover:bg-slate-900 transition-all shadow-lg shadow-red-200">
          <Heart :size="16" class="fill-current" />
          SUPPORT
        </button>
      </div>
    </nav>

    <!-- HERO SECTION -->
    <header class="relative h-[400px] w-full bg-slate-900 overflow-hidden">
      <img src="https://images.unsplash.com/photo-1532960401447-7dd05bef20b0?q=80&w=2000&auto=format&fit=crop" class="w-full h-full object-cover opacity-30" />
      <div class="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
        <h1 class="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic drop-shadow-2xl">
          Manhattan Proclamation
        </h1>
        <div class="h-2 w-32 bg-red-600 my-6"></div>
        <p class="text-white font-bold uppercase tracking-[0.5em] text-sm md:text-xl">Jesus is the Only Way to Salvation</p>
      </div>
    </header>

    <!-- MAIN CONTENT -->
    <main class="max-w-7xl mx-auto py-20 px-6 space-y-32 flex-grow">
      
      <!-- ROW 1: WHAT WE BELIEVE -->
      <section id="beliefs" class="space-y-12">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">What We Believe</h2>
          <div class="h-1 w-20 bg-red-600 mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl relative">
            <Quote class="absolute top-8 left-8 text-white/5" :size="160" />
            <p class="text-2xl md:text-4xl leading-tight font-serif italic relative z-10">
              "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
            </p>
            <p class="mt-8 font-black text-red-500 uppercase tracking-[0.4em] relative z-10">— JOHN 3:16</p>
          </div>
          
          <div class="space-y-8">
            <div class="space-y-4">
              <h3 class="text-3xl font-black uppercase text-slate-800 italic">The Only Mediator</h3>
              <p class="text-xl text-slate-600 leading-relaxed">
                We believe that <strong class="text-slate-900 underline decoration-red-600 decoration-4">Jesus Christ</strong> is the only path to the salvation of the soul. 
              </p>
            </div>
            <div class="grid grid-cols-1 gap-4">
              <div class="p-6 bg-slate-50 rounded-2xl border-l-8 border-red-600 shadow-sm">
                <p class="font-bold text-slate-800 text-lg">
                  There is no other god, and no other name by which man can be saved. He is the sole mediator between God the Father and mankind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ROW 2: IMAGE GALLERY -->
      <section id="gallery" class="space-y-12">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Mission Gallery</h2>
          <div class="h-1 w-20 bg-red-600 mx-auto"></div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="(img, i) in photos" :key="i" class="group relative aspect-square rounded-[2rem] overflow-hidden bg-slate-100 shadow-xl border-8 border-white">
            <img :src="img" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div class="absolute inset-0 bg-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        </div>
      </section>

      <!-- ROW 3: ACTIVITIES -->
      <section id="activities" class="space-y-12">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Team Activities</h2>
          <div class="h-1 w-20 bg-red-600 mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Schedule -->
          <div class="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 text-center group hover:bg-white hover:shadow-2xl transition-all">
            <div class="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-200">
              <Clock class="text-white" :size="30" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-4">Outreach</h3>
            <p class="text-slate-900 font-black text-lg">Saturdays: 11AM – 2PM</p>
            <p class="text-slate-500 font-bold mt-2">Penn Station Area, NYC</p>
          </div>

          <!-- Uniforms -->
          <div class="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 text-center group hover:bg-white hover:shadow-2xl transition-all">
            <div class="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-200">
              <Shirt class="text-white" :size="30" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-4">Uniforms</h3>
            <p class="text-slate-600 font-medium">Ongoing members receive:</p>
            <p class="text-red-600 font-black text-xl mt-2 italic uppercase tracking-tighter">Free Jacket & Hat</p>
          </div>

          <!-- 50 States -->
          <div class="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200 text-center group hover:bg-white hover:shadow-2xl transition-all">
            <div class="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-200">
              <Truck class="text-white" :size="30" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-4">50 States</h3>
            <p class="text-slate-600 font-medium leading-relaxed">National tour starts with 15+ members.</p>
            <p class="mt-4 text-[10px] uppercase font-black text-slate-400 tracking-[0.2em]">Self-Funded Travel</p>
          </div>
        </div>
      </section>

      <!-- BOTTOM CALL TO ACTION -->
      <section class="bg-red-600 rounded-[3rem] p-12 md:p-20 text-white text-center shadow-2xl shadow-red-200 relative overflow-hidden">
        <div class="relative z-10 space-y-8">
          <h2 class="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">Join the Proclamation</h2>
          <p class="text-xl md:text-2xl text-red-100 max-w-2xl mx-auto font-medium">
            We are seeking committed believers to stand for the Truth in the heart of New York City and across America.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button class="bg-white text-red-600 font-black px-10 py-5 rounded-2xl uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-xl">
              Apply to Join
            </button>
            <button @click="goToSupport" class="bg-slate-900 text-white font-black px-10 py-5 rounded-2xl uppercase tracking-widest hover:bg-black transition-all shadow-xl flex items-center justify-center gap-2">
              <Heart :size="20" class="fill-red-600 text-red-600" />
              Support Mission
            </button>
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
    <footer class="bg-slate-900 text-white pt-20 pb-10 px-6">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
        <!-- Brand Column -->
        <div class="space-y-6">
          <div class="font-black text-2xl tracking-tighter uppercase italic">
            Proclamation <span class="text-red-600">NYC</span>
          </div>
          <p class="text-slate-400 text-sm leading-relaxed">
            A missionary team dedicated to proclaiming that Jesus Christ is the only way to salvation. Starting in Manhattan, moving to all 50 states.
          </p>
          <div class="flex gap-4">
            <a href="#" class="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><Instagram :size="18" /></a>
            <a href="#" class="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><Facebook :size="18" /></a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="space-y-6">
          <h4 class="font-black uppercase tracking-widest text-red-500 text-sm">Navigation</h4>
          <ul class="space-y-4 text-slate-300 font-bold uppercase text-xs tracking-widest">
            <li><a href="#" class="hover:text-white transition-colors">Statement of Faith</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Mission Gallery</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Weekly Schedule</a></li>
            <li><a href="#" @click.prevent="goToSupport" class="hover:text-white transition-colors">Support the Mission</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="space-y-6">
          <h4 class="font-black uppercase tracking-widest text-red-500 text-sm">Contact Us</h4>
          <ul class="space-y-4 text-slate-300 text-sm">
            <li class="flex items-center gap-3">
              <MapPin class="text-red-600" :size="18" />
              <span>Penn Station Area, Manhattan, NY</span>
            </li>
            <li class="flex items-center gap-3">
              <Mail class="text-red-600" :size="18" />
              <span>mission@proclamationnyc.org</span>
            </li>
            <li class="flex items-center gap-3">
              <Phone class="text-red-600" :size="18" />
              <span>(Contact Team Leader)</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em]">
        <p>© 2026 Manhattan Proclamation Missionary Team</p>
        <p>Jesus is Lord</p>
      </div>
    </footer>

  </div>
</template>