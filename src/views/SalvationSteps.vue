<!-- Save this as src/components/SalvationSteps.vue -->

<template>
  <!-- 1. px-0 on mobile allows cards to touch the edges. pb-20 adds space at the bottom -->
  <section class="pb-20 px-0 md:px-6 bg-white">
    <div class="max-w-7xl mx-auto">
      
      <!-- Section Header: We keep px-6 here so the text doesn't touch the screen edge -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 px-6 md:px-0">
        <div class="space-y-4">
          <h2 class="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none italic text-slate-900">
            The <span class="text-red-600">4</span> Steps
          </h2>
          <p class="text-xl font-bold uppercase tracking-[0.3em] text-slate-400">To Eternal Life</p>
        </div>
        <div class="h-px flex-grow bg-slate-200 mb-4 mx-8 hidden md:block"></div>
        <p class="max-w-xs text-sm font-bold text-slate-500 uppercase leading-relaxed">
          A simple path to understanding God's plan for your soul.
        </p>
      </div>

      <!-- 2. The Grid: gap-12 on mobile creates the big vertical space you want between cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 px-0">
        
        <!-- STEP 1 -->
        <!-- rounded-none on mobile makes it full-width flush; p-10 adds more internal space -->
        <div class="group relative bg-slate-900 rounded-none md:rounded-[2.5rem] p-10 md:p-8 text-white overflow-hidden transition-all">
          <div class="relative z-10 flex flex-col h-full">
            <div class="bg-red-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <span class="text-2xl">🛡️</span>
            </div>
            <span class="text-xs font-black uppercase tracking-widest text-red-500 mb-2">Step 01</span>
            <h3 class="text-3xl font-black uppercase italic mb-4">The Origin</h3>
            <p class="text-slate-400 leading-relaxed mb-8 text-lg">
              Heaven was created for you. Hell was for the devil. But through temptation, the enemy sought to steal humanity's destiny.
            </p>
          </div>
          <div class="absolute -bottom-10 -right-10 text-[12rem] font-black text-white/[0.03] leading-none pointer-events-none">1</div>
        </div>

        <!-- STEP 2 -->
        <div class="group relative bg-slate-50 rounded-none md:rounded-[2.5rem] p-10 md:p-8 border-y md:border border-slate-200 overflow-hidden transition-all">
          <div class="relative z-10 flex flex-col h-full">
            <div class="bg-slate-900 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <span class="text-2xl">⚖️</span>
            </div>
            <span class="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Step 02</span>
            <h3 class="text-3xl font-black uppercase italic mb-4 text-slate-900">The Fall</h3>
            <p class="text-slate-600 leading-relaxed mb-8 text-lg">
              Sin cut us off from God. By following temptation, the path to Heaven was blocked, leaving us destined for separation.
            </p>
          </div>
          <div class="absolute -bottom-10 -right-10 text-[12rem] font-black text-slate-200/50 leading-none pointer-events-none">2</div>
        </div>

        <!-- STEP 3 -->
        <div class="group relative bg-slate-50 rounded-none md:rounded-[2.5rem] p-10 md:p-8 border-y md:border border-slate-200 overflow-hidden transition-all">
          <div class="relative z-10 flex flex-col h-full">
            <div class="bg-slate-900 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <span class="text-2xl">🔥</span>
            </div>
            <span class="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Step 03</span>
            <h3 class="text-3xl font-black uppercase italic mb-4 text-slate-900">The Choice</h3>
            <div class="space-y-4 mb-8">
              <p class="text-red-600 font-bold text-sm uppercase">● Eternal Flames</p>
              <p class="text-blue-500 font-bold text-sm uppercase">● Eternal Happiness</p>
              <p class="text-slate-500 text-lg italic mt-4">"Which way do you prefer?"</p>
            </div>
          </div>
          <div class="absolute -bottom-10 -right-10 text-[12rem] font-black text-slate-200/50 leading-none pointer-events-none">3</div>
        </div>

        <!-- STEP 4 -->
        <div class="group relative bg-red-600 rounded-none md:rounded-[2.5rem] p-10 md:p-8 text-white overflow-hidden transition-all shadow-xl">
          <div class="relative z-10 flex flex-col h-full">
            <div class="bg-white w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <span class="text-2xl">✝️</span>
            </div>
            <span class="text-xs font-black uppercase tracking-widest text-red-200 mb-2">Step 04</span>
            <h3 class="text-3xl font-black uppercase italic mb-4">The Savior</h3>
            <p class="text-white leading-relaxed mb-8 text-lg">
              Jesus died on the Cross instead of us. Through His sacrifice, you are forgiven and allowed to enter Heaven.
            </p>
          </div>
          <div class="absolute -bottom-10 -right-10 text-[12rem] font-black text-white/10 leading-none pointer-events-none">4</div>
        </div>
      </div>

      <!-- PRAYER SECTION -->
      <div class="mt-20 bg-slate-900 rounded-none md:rounded-[4rem] p-1 text-white overflow-hidden">
        <div class="border-y md:border border-white/10 rounded-none md:rounded-[3.9rem] p-12 md:p-24 flex flex-col items-center text-center space-y-10">
          <div class="space-y-4">
            <h3 class="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Receive Him Now</h3>
            <p class="text-red-500 font-bold uppercase tracking-[0.4em] text-sm">Read this prayer out loud</p>
          </div>
          <p class="max-w-3xl text-2xl md:text-4xl font-serif italic leading-tight text-slate-200">
            "Heavenly Father, I am a sinner, I believe Jesus died for my sins and He rose from the dead to be my savior. Please forgive my sins, and give me the gift of eternal life. In Jesus' name we pray, Amen."
          </p>
          <div class="flex flex-col items-center gap-4">
            <div class="bg-red-600 px-12 py-6 rounded-full font-black uppercase tracking-widest text-xl">
              Congratulations!
            </div>
            <p class="text-slate-400 text-sm italic">Your name is now written in the Book of Life in Heaven.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>