.vue
<script setup>
import { ref, reactive } from 'vue';

// State
const isMenuOpen = ref(false);
const activeDropdown = ref(null);

const mobileSubmenus = reactive({
  evangelism: false,
  ministries: false,
  seminary: false
});

// Methods
const toggleDropdown = (menu) => {
  activeDropdown.value = activeDropdown.value === menu ? null : menu;
};

const toggleMobileSubmenu = (menu) => {
  mobileSubmenus[menu] = !mobileSubmenus[menu];
};

const closeAllDropdowns = () => {
  activeDropdown.value = null;
  isMenuOpen.value = false;
};
</script>

<template>
  <nav class="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-[100]">
    <div class="container mx-auto px-4 py-4 flex justify-between items-center">
      
      <!-- Left Side Logo & Branding -->
      <router-link to="/" class="flex items-center space-x-3 group">
  <img src="/src/assets/images/jesus-army.png" alt="Jesus Army" class="w-10 h-10 rounded-full object-cover shadow-md border-4 border-black-600 p-0.5" />
      <!-- Text Branding -->
  <div class="flex flex-col items-center justify-center h-12">
    <span class="text-red-600 font-black text-xl lg:text-2xl leading-none tracking-tighter">
      JESUS ONLY SAVES
    </span>
    <span class="text-slate-500 font-bold text-[10px] tracking-[0.2em] leading-none uppercase mt-1 text-center">
      TalithaKoum Mission Church
    </span>
  </div>
      </router-link>

      <!-- Desktop Menu -->
      <div class="hidden lg:flex items-center space-x-6">
        <router-link to="/jesus" class="nav-link">Why Jesus Only</router-link>

        <!-- Evangelism Dropdown -->
        <div class="relative py-2 menu-container">
          <button @click.stop="toggleDropdown('evangelism')" class="nav-link flex items-center focus:outline-none py-1">
            Evangelism
            <svg class="w-3 h-3 ml-1 transform transition-transform duration-200" :class="activeDropdown === 'evangelism' ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div v-show="activeDropdown === 'evangelism'" class="absolute left-0 top-full pt-1 w-48 z-50">
            <div class="bg-white rounded-lg shadow-xl border border-gray-100 py-2">
              <router-link to="/evangelism/new-york" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">New York</router-link>
              <router-link to="/evangelism/usa" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">USA (50 States)</router-link>
              <router-link to="/evangelism/south-korea" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">South Korea</router-link>
              <router-link to="/evangelism/toronto" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Toronto, Canada</router-link>
            </div>
          </div>
        </div>

        <!-- Homeless Outreach Link -->
        <router-link to="/Homeless-Outreach" class="nav-link">Homeless Outreach</router-link>

        <!-- Seminary Link -->
        <router-link to="/seminary" class="nav-link">Seminary</router-link>

        <router-link to="/about" class="nav-link">About</router-link>
        <router-link to="/contact" class="nav-link">Contact</router-link>
              
        <router-link to="/support" class="bg-red-600 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition shadow-md">
          Support
        </router-link>
      </div>

      <!-- Mobile Menu Button -->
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
      <div v-if="isMenuOpen" class="lg:hidden bg-white border-t border-gray-100 shadow-xl max-h-[80vh] overflow-y-auto">
        <div class="flex flex-col p-4 space-y-4">
          <router-link @click="isMenuOpen = false" to="/jesus" class="nav-link text-base">Why Jesus Only</router-link>
          
          <!-- Mobile Evangelism Accordion -->
          <div class="border-b border-gray-100 pb-2">
            <button @click="toggleMobileSubmenu('evangelism')" class="w-full flex justify-between items-center nav-link text-base focus:outline-none">
              Evangelism
              <span class="text-lg font-bold" v-text="mobileSubmenus.evangelism ? '-' : '+'"></span>
            </button>
            <div v-if="mobileSubmenus.evangelism" class="pl-4 space-y-2 mt-2 bg-gray-50 py-2 rounded">
              <router-link @click="isMenuOpen = false" to="/evangelism/new-york" class="block text-xs font-bold text-slate-600 uppercase tracking-wider py-1">New York</router-link>
              <router-link @click="isMenuOpen = false" to="/evangelism/usa" class="block text-xs font-bold text-slate-600 uppercase tracking-wider py-1">USA (50 States)</router-link>
              <router-link @click="isMenuOpen = false" to="/evangelism/south-korea" class="block text-xs font-bold text-slate-600 uppercase tracking-wider py-1">South Korea</router-link>
              <router-link @click="isMenuOpen = false" to="/evangelism/toronto" class="block text-xs font-bold text-slate-600 uppercase tracking-wider py-1">Toronto, Canada</router-link>
            </div>
          </div>

          <router-link @click="isMenuOpen = false" to="/Homeless-Outreach" class="nav-link text-base">Homeless Outreach</router-link>
          <router-link @click="isMenuOpen = false" to="/seminary" class="nav-link text-base">Seminary</router-link>
          <router-link @click="isMenuOpen = false" to="/about" class="nav-link text-base">About</router-link>  
          <router-link @click="isMenuOpen = false" to="/contact" class="nav-link text-base">Contact</router-link>
          
          <router-link @click="isMenuOpen = false" to="/support" class="bg-red-600 text-white px-6 py-3 rounded-xl text-center font-bold uppercase tracking-widest">
            Support
          </router-link>
        </div>
      </div>
    </transition>
  </nav>
</template>

<style>
.nav-link { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #475569; cursor: pointer; }
.nav-link:hover { color: #dc2626; }
.router-link-active:not(.bg-red-600) { color: #dc2626 !important; }
</style>
