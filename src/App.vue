<template>
  <div id="app" class="min-h-screen bg-white flex flex-col">
    <!-- HEADER -->
    <nav class="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-[100]">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        
        <!-- Left Side Logo -->
        <router-link to="/" class="flex flex-col">
          <div class="flex flex-col items-center justify-center">
            <span class="text-red-600 font-black text-2xl leading-none tracking-tighter">
              JESUS ONLY
            </span>
            <span class="text-slate-500 font-bold text-[10px] tracking-[0.3em] leading-none uppercase mt-1">
              PROCLAMATION
            </span>
          </div>
        </router-link>

        <!-- Desktop Menu (Hidden on mobile, shows on large screens) -->
        <div class="hidden lg:flex items-center space-x-6">
          <router-link to="/jesus" class="nav-link">Why Jesus Only</router-link>
          <router-link to="/tour" class="nav-link">Proclamation Tour</router-link>
          <router-link to="/homeless" class="nav-link">Homeless Outreach</router-link>
          <router-link to="/college" class="nav-link">Bible College</router-link>
          <router-link to="/about" class="nav-link">About</router-link>
          <router-link to="/support" class="bg-red-600 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition shadow-md">
            Support
          </router-link>
        </div>

        <!-- Mobile Menu Button (Hamburger) -->
        <div class="lg:hidden flex items-center">
          <button @click="isMenuOpen = !isMenuOpen" class="text-slate-600 focus:outline-none">
            <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="transform -translate-y-4 opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-4 opacity-0"
      >
        <div v-if="isMenuOpen" class="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div class="flex flex-col p-4 space-y-4">
            <router-link @click="isMenuOpen = false" to="/jesus" class="nav-link text-base">Why Jesus Only</router-link>
             <router-link @click="isMenuOpen = false" to="/tour" class="nav-link text-base">Proclamation Tour</router-link>
            <router-link @click="isMenuOpen = false" to="/homeless" class="nav-link text-base">Homeless Outreach</router-link>
            <router-link @click="isMenuOpen = false" to="/college" class="nav-link text-base">Bible College</router-link>
             <router-link @click="isMenuOpen = false" to="/about" class="nav-link text-base">About</router-link>
            <router-link @click="isMenuOpen = false" to="/support" class="bg-red-600 text-white px-6 py-3 rounded-xl text-center font-bold uppercase tracking-widest">
              Support
            </router-link>
          </div>
        </div>
      </transition>
    </nav>

    <!-- MAIN CONTENT -->
    <main class="flex-grow">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)
</script>

<style>
body {
  margin: 0;
  font-family: 'Inter', sans-serif;
}

.nav-link {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #475569; /* slate-600 */
  text-decoration: none;
  transition: color 0.2s;
}

.nav-link:hover {
  color: #dc2626; /* red-600 */
}

/* Active Link Style */
.router-link-active:not(.bg-red-600) {
  color: #dc2626 !important;
}
</style>