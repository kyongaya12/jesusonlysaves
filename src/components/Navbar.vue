<template>
  <nav class="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-[100]" @click="handleClickOutside">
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
              <router-link to="/evangelism/toronto" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Toronto,Canada</router-link>
            </div>
          </div>
        </div>

        <!-- Ministries Dropdown -->
        <div class="relative py-2 menu-container">
          <button @click.stop="toggleDropdown('ministries')" class="nav-link flex items-center focus:outline-none py-1">
            Ministries
            <svg class="w-3 h-3 ml-1 transform transition-transform duration-200" :class="activeDropdown === 'ministries' ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div v-show="activeDropdown === 'ministries'" class="absolute left-0 top-full pt-1 w-52 z-50">
            <div class="bg-white rounded-lg shadow-xl border border-gray-100 py-2">
              <router-link to="/homeless" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Homeless Outreach</router-link>
              <router-link to="/ministries/english" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">English</router-link>
              <router-link to="/ministries/korean" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Korean</router-link>
              <router-link to="/ministries/indonesian" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Indonesian</router-link>
              <router-link to="/ministries/bangladeshi" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Bangladeshi</router-link>
              <router-link to="/ministries/india" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">India</router-link>
              <router-link to="/ministries/dominican" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Dominican Rep.</router-link>
            </div>
          </div>
        </div>

        <!-- Seminary Dropdown -->
        <div class="relative py-2 menu-container">
          <button @click.stop="toggleDropdown('seminary')" class="nav-link flex items-center focus:outline-none py-1">
            Seminary
            <svg class="w-3 h-3 ml-1 transform transition-transform duration-200" :class="activeDropdown === 'seminary' ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          <div v-show="activeDropdown === 'seminary'" class="absolute left-0 top-full pt-1 w-52 z-50">
            <div class="bg-white rounded-lg shadow-xl border border-gray-100 py-2">
              <router-link to="/seminary/courses" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Courses</router-link>
              <router-link to="/seminary/syllabus" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Syllabus</router-link>
              <router-link to="/seminary/training" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Training</router-link>
              <router-link to="/seminary/graduation" @click="closeAllDropdowns" class="block px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50 hover:text-red-600 uppercase tracking-wider">Graduation</router-link>
            </div>
          </div>
        </div>
        <router-link to="/seminary" class="nav-link">Seminary</router-link>
        <router-link to="/about" class="nav-link">About</router-link>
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
              <router-link @click="isMenuOpen = false" to="/evangelism
