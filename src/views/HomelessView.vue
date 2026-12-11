<template>

<div class="min-h-screen bg-white text-slate-800 py-0 sm:py-10 px-0 sm:px-6 lg:px-8">
  <!-- Reduced space-y-12 to space-y-4 or similar -->
  <div class="max-w-7xl mx-auto space-y-4"> 
    
    <!-- Top Large Landscape Hero Image -->
    <div class="relative w-full sm:h-140 sm:rounded-3xl overflow-hidden shadow-none sm:shadow-lg border-0">
      <img :src="img1" alt="Image 1" class="md:object-cover w-full h-full" />  
    </div>
    
    <!-- Adjusted section padding from py-8 to pt-0 pb-8 -->
      <div class="max-w-4xl mx-auto p-6">
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div class="p-8 sm:p-10">
        <!-- Title Section -->
        <div class="mb-8">
          <h2 class="text-3xl font-serif font-bold text-gray-900 mb-2">Street Evangelism & Outreach</h2>
          <div class="h-1 w-20 bg-indigo-600"></div>
        </div>

        <!-- Main Narrative -->
        <div class="space-y-6 text-gray-700 text-lg leading-relaxed">
          <p>
            Following their move from Korea to New York, 
            <span class="font-semibold text-indigo-900">Rev. Paul</span> and his wife devoted themselves 
            to the work of street evangelism. Their path eventually led them to 
            <span class="font-medium">Elmhurst</span>, the home of Rev. Paul’s church, 
            where they felt a profound calling to serve the local homeless community.
          </p>

          <p>
            Through a divine connection, they partnered with Spanish-speaking pastor 
            <span class="italic">Young Hee Bae</span> to bridge language barriers, 
            enabling them to minister more effectively. This partnership has been 
            instrumental in reaching a diverse local population.
          </p>

          <p>
            Today, Rev. Paul’s wife serves alongside him as a fellow pastor, playing 
            an integral role in their outreach. Beyond providing essential material support, 
            they are dedicated to sharing the Word of God and providing a warm meal 
            for the community every Sunday.
          </p>
        </div>

        <!-- Key Pillars Section -->
        <div class="mt-10 pt-8 border-t border-gray-100">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="flex gap-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 bg-indigo-50 flex items-center justify-center rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
              <div>
                <h4 class="font-bold text-gray-900">Spiritual Ministry</h4>
                <p class="text-gray-600 text-sm">Sharing the Word of God through dedicated street evangelism.</p>
              </div>
            </div>

            <div class="flex gap-4">
              <div class="flex-shrink-0">
                <div class="w-12 h-12 bg-orange-50 flex items-center justify-center rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                  </svg>
                </div>
              </div>
              <div>
                <h4 class="font-bold text-gray-900">Community Support</h4>
                <p class="text-gray-600 text-sm">Providing warm Sunday meals and essential material aid.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
    
  </div>
</div>

    <!-- Two Column Image Section -->
    <section class="max-w-4xl mx-auto px-4 pb-12">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 gap-y-4">
        <div class="bg-gray-200 rounded-lg overflow-hidden h-64 flex items-center justify-center">
          <img src="/src/assets/images/ministries-homeless.jpg" alt="Image 1" class="object-cover w-full h-full" />
        </div>
        <div class="bg-gray-200 rounded-lg overflow-hidden h-64 flex items-center justify-center">
          <img src="/src/assets/images/ministries-homeless2.jpg" alt="Image 2" class="object-cover w-full h-full" />
        </div>

         <div class="bg-gray-200 rounded-lg overflow-hidden h-64 flex items-center justify-center">
          <img src="/src/assets/images/ministries-homeless3.jpg" alt="Image 1" class="object-cover w-full h-full" />
        </div>
        <div class="bg-gray-200 rounded-lg overflow-hidden h-64 flex items-center justify-center">
          <img src="/src/assets/images/ministries-homeless4.jpg" alt="Image 2" class="object-cover w-full h-full" />
        </div>
      </div>    

    </section>

</template>

<script setup>
// You can add reactive data or logic here if needed
import img1 from '@/assets/images/homeless-outreach-banner.png';
</script>