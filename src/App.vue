<template>
  <div id="app" class="min-h-screen bg-white flex flex-col">
    <!-- SINGLE HEADER -->
    <nav class="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-[100]">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        
        <!-- Left Side Logo: JESUS ONLY -->
        <router-link to="/" class="flex flex-col">
         <div class="flex flex-col items-center justify-center">
  <!-- Top Line: Jesus Only -->
  <span class="text-red-600 font-black text-2xl leading-none tracking-tighter">
    JESUS ONLY
  </span>
  
  <!-- Bottom Line: Proclamation (Centered) -->
  <span class="text-slate-500 font-bold text-[10px] tracking-[0.3em] leading-none uppercase mt-1">
    PROCLAMATION
  </span>
</div>

        </router-link>

        <!-- Right Side Menu -->
        <div class="flex items-center space-x-6">
         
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