<template>
  <div id="app" class="min-h-screen bg-white flex flex-col">
    <!-- SINGLE HEADER -->
    <nav class="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-[100]">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        
        <!-- Left Side Logo: JESUS ONLY -->
        <router-link to="/" class="flex flex-col">
          <span class="text-xl font-black tracking-tighter text-red-600 uppercase leading-none">
            JESUS ONLY
          </span>
          <span class="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] leading-tight">
            Proclamation NYC
          </span>
        </router-link>

        <!-- Right Side Menu -->
        <div class="flex items-center space-x-6">
          <router-link to="/" class="nav-link">Home</router-link>
          <router-link to="/about" class="nav-link">About</router-link>
          
          <!-- Support Button (Replaces Register) -->
          <router-link to="/support" class="bg-red-600 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition shadow-md">
            Support
          </router-link>
        </div>
      </div>
    </nav>

    <!-- MAIN CONTENT -->
    <main class="flex-grow">
      <router-view />
    </main>
  </div>
</template>

<script setup>
// No extra logic needed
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