<template>

<div class="min-h-screen bg-white text-slate-800 py-0 sm:py-10 px-0 sm:px-6 lg:px-8">
  <!-- Reduced space-y-12 to space-y-4 or similar -->
  <div class="max-w-7xl mx-auto space-y-4"> 
    
    <!-- Top Large Landscape Hero Image -->
    <div class="relative w-full sm:h-140 sm:rounded-3xl overflow-hidden shadow-none sm:shadow-lg border-0">
      <img :src="img1" alt="Image 1" class="md:object-cover w-full h-full" />  
    </div>
    

    
     <div class="bg-white font-sans text-slate-900">
    <!-- SECTION 1: Street Evangelism & Outreach -->
    <section class="max-w-6xl mx-auto px-6 py-8 md:py-24">
      <div class="flex flex-col md:flex-row items-center gap-12">
        <!-- Text Content -->
        <div class="flex-1 order-2 md:order-1">
          <div class="w-12 h-1 bg-blue-600 mb-6"></div>
          <h2 class="text-blue-600 font-bold tracking-widest text-sm mb-2 uppercase">Korea to New York</h2>
          <h1 class="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Street Evangelism <br />
            <span class="text-slate-400">& Outreach</span>
          </h1>
          <p class="text-lg text-slate-600 mb-8 leading-relaxed">
            Following their move from Korea to New York, Rev. Paul and his wife devoted themselves to the work of street evangelism. Their path eventually led them to Elmhurst, where they felt a profound calling to serve the local homeless community.
          </p>
          <div class="inline-flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
            <div class="w-3 h-3 bg-green-500 rounded-full"></div>
            <p class="text-sm font-medium text-slate-700">
              Partnered with Pastor <span class="font-bold">Young Hee Bae</span> to bridge language barriers.
            </p>
          </div>
        </div>
        <!-- Image 1 -->
        <div class="flex-1 order-1 md:order-2 flex justify-center">
          <div class="relative group">
            <div class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src="/src/assets/images/spanish-homeless-outreach-sermon.jpg" 
              alt="Rev Paul Preaching" 
              class="relative rounded-2xl shadow-2xl w-full max-w-[380px] aspect-[3/4] object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: A Shared Calling -->
    <section class="max-w-6xl mx-auto px-6 py-16 md:py-24 border-t border-slate-50">
      <div class="flex flex-col md:flex-row items-center gap-12">
        <!-- Image 2 -->
        <div class="flex-1 flex justify-center">
          <img 
            src="/src/assets/images/spanish-homeless-outreach-food.jpg" 
            alt="Community Support" 
            class="rounded-2xl shadow-2xl w-full max-w-[380px] aspect-[3/4] object-cover"
          />
        </div>
        <!-- Text Content -->
        <div class="flex-1">
          <h2 class="text-3xl font-bold mb-6">A Shared Calling</h2>
          <p class="text-lg text-slate-600 mb-8 leading-relaxed">
            Today, Rev. Paul's wife serves alongside him as a fellow pastor, playing an integral role in their outreach. Beyond providing essential material support, they are dedicated to sharing the Word of God and providing a warm meal for the community every Sunday.
          </p>
          <ul class="space-y-4 mb-10">
            <li class="flex items-start gap-3">
              <div class="mt-1 bg-blue-600 rounded-full p-1 text-white">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
              </div>
              <div>
                <h4 class="font-bold">Material Support</h4>
                <p class="text-sm text-slate-500">Essential supplies and warm meals every Sunday.</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <div class="mt-1 bg-blue-600 rounded-full p-1 text-white">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
              </div>
              <div>
                <h4 class="font-bold">Spiritual Guidance</h4>
                <p class="text-sm text-slate-500">Dedicated sharing of the Word of God.</p>
              </div>
            </li>
          </ul>
          <button class="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
            Get Involved
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION 3: Mission & Donation (Bottom Section) -->
    <section class="bg-slate-50 py-20 px-6">
      <div class="max-w-6xl mx-auto">
        <div class="bg-white rounded-[2rem] shadow-xl overflow-hidden flex flex-col md:flex-row">
          <!-- Left: Story -->
          <div class="flex-[1.2] p-8 md:p-16">
            <h3 class="text-blue-600 font-bold text-xs uppercase tracking-widest mb-4">Our Mission & Calling</h3>
            <h2 class="text-3xl font-extrabold mb-6">Feeding the Souls of Elmhurst and Woodside</h2>
            <div class="space-y-4 text-slate-600 leading-relaxed">
              <p>Hallelujah! 25 years ago, God commanded us to feed the poor, the marginalized, the strangers, the orphans, and the widows.</p>
              <p>In obedience to His call, <strong>Talithakoum Mission Church</strong> serves the multi-ethnic heart of Queens, providing worship and meals to 60+ people every week.</p>
            </div>
          </div>
          <!-- Right: Support Box -->
          <div class="flex-1 bg-blue-900 text-white p-8 md:p-16 flex flex-col justify-center">
            <div class="space-y-6">
              <div class="flex items-center gap-4">
                <div class="bg-blue-700 p-2 rounded-lg">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"></path></svg>
                </div>
                <p class="font-medium">Multi-Ethnic Outreach</p>
              </div>
              <div class="flex items-center gap-4">
                <div class="bg-blue-700 p-2 rounded-lg">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                </div>
                <p class="font-medium">Spiritual & Physical Food</p>
              </div>
              
              <hr class="border-blue-800 my-6" />
              
              <h4 class="text-xl font-bold mb-2 text-center">Support the Mission</h4>
              <!-- STRIPE LINK GOES HERE -->
              <a href="/support" class="block w-full bg-yellow-500 hover:bg-yellow-400 text-blue-900 font-black py-4 rounded-xl text-center transition shadow-lg">
                DONATE 
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
    
  </div>
</div>




    <main class="max-w-7xl mx-auto px-0 md:px-6 space-y-12 flex-grow w-full"> 
     <section class="space-y-12 pt-12 mt-24">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Mission Gallery</h2>
        </div>       
      </section>     
    </main>

     <div class="max-w-7xl mx-auto px-4 py-12">
    
    <!-- 
      grid-cols-1: 1 column on mobile (6 rows total)
      md:grid-cols-2: 2 columns on desktop (3 rows total)
      gap-4: spacing between images
    -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      
      <!-- ROW 1 -->
      <div class="w-full">
        <img src="/src/assets/images/spanish-homeless-outreach11.jpg" alt="Mission 1" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/spanish-homeless-outreach2.jpg" alt="Mission 2" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>

      <!-- ROW 2 -->
      <div class="w-full">
        <img src="/src/assets/images/spanish-homeless-outreach3.jpg" alt="Mission 3" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/spanish-homeless-outreach5.jpg" alt="Mission 4" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>

      <!-- ROW 3 -->
      <div class="w-full">
        <img src="/src/assets/images/spanish-homeless-outreach4.jpg" alt="Mission 5" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/spanish-homeless-outreach.jpg" alt="Mission 6" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>

    </div>
  </div>



</template>

<script setup>
// You can add reactive data or logic here if needed
import img1 from '@/assets/images/homeless-outreach-banner.png';
</script>