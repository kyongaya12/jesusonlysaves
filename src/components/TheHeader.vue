<script setup>
import { ref } from 'vue'
// Note: Install with `npm install lucide-vue-next`
import { Menu, X } from 'lucide-react'

const isOpen = ref(false)

const navLinks = [
  { name: 'ABOUT', href: '/about' },
  { name: 'HOMELESS', href: '/homeless' },
  { name: 'PROCLAMATION TOUR', href: '/tour' },
  { name: 'BIBLE COLLEGE', href: '/college' },
  { name: 'SUPPORT', href: '/support', isButton: true },
]
</script>

<template>
  <nav class="bg-white shadow-md w-full sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-20 items-center">
        
        <!-- Logo Section -->
        <div class="flex-shrink-0 flex flex-col cursor-pointer group">
          <span class="text-red-600 font-black text-xl md:text-2xl leading-none tracking-tighter group-hover:text-red-700 transition-colors">
            JESUS ONLY
          </span>
          <span class="text-gray-500 text-[10px] md:text-[11px] tracking-[0.25em] font-bold">
            PROCLAMATION
          </span>
        </div>

        <!-- Desktop Menu (Hidden on mobile/tablet, shows on Large screens) -->
        <div class="hidden lg:flex items-center space-x-6 xl:space-x-8">
          <template v-for="link in navLinks" :key="link.name">
            <a
              v-if="!link.isButton"
              :href="link.href"
              class="text-gray-700 hover:text-red-600 font-bold text-sm tracking-wide transition-colors duration-200"
            >
              {{ link.name }}
            </a>
            <a
              v-else
              :href="link.href"
              class="bg-red-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-red-700 transition-all transform hover:scale-105 shadow-md active:scale-95"
            >
              {{ link.name }}
            </a>
          </template>
        </div>

        <!-- Mobile Menu Button (Shows on screens smaller than 'lg') -->
        <div class="lg:hidden flex items-center">
          <button
            @click="isOpen = !isOpen"
            class="text-gray-700 hover:text-red-600 focus:outline-none p-2 transition-colors"
          >
            <!-- Toggle between Menu and X icons -->
            <component :is="isOpen ? X : Menu" :size="32" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Dropdown Menu -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform -translate-y-10 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-10 opacity-0"
    >
      <div v-if="isOpen" class="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-2xl">
        <div class="px-4 pt-2 pb-8 space-y-2">
          <a
            v-for="link in navLinks"
            :key="link.name"
            :href="link.href"
            @click="isOpen = false"
            :class="[
              'block px-4 py-4 text-lg font-bold transition-colors',
              link.isButton
                ? 'text-white bg-red-600 rounded-xl text-center mt-4 shadow-lg active:bg-red-700'
                : 'text-gray-700 hover:text-red-600 border-b border-gray-50'
            ]"
          >
            {{ link.name }}
          </a>
        </div>
      </div>
    </transition>
  </nav>
</template>