<template>

<div class="min-h-screen bg-white text-slate-800 py-0 sm:py-10 px-0 sm:px-6 lg:px-8">
  <!-- Reduced space-y-12 to space-y-4 or similar -->
  <div class="max-w-7xl mx-auto space-y-4"> 
    
    <!-- Top Large Landscape Hero Image -->
    <div class="relative w-full sm:h-140 sm:rounded-3xl overflow-hidden shadow-none sm:shadow-lg border-0">
      <img :src="img1" alt="Image 1" class="md:object-cover w-full h-full" />  
    </div>
    
    <!-- Adjusted section padding from py-8 to pt-0 pb-8 -->
    <section class="max-w-4xl mx-auto pt-10 pb-8 px-4">
      <h2 class="text-2xl font-semibold mb-4">Homeless Outreach</h2>
      <p class="text-gray-700">
       Following their move from Korea to New York, Rev. Paul and his wife devoted themselves to the work of street evangelism. Their path eventually led them to Elmhurst, the home of Rev. Paul’s church, where they felt a profound calling to serve the local homeless community. Through a divine connection, they partnered with Spanish-speaking pastor Young Hee Bae to bridge language barriers, enabling them to minister more effectively. Today, Rev. Paul’s wife serves alongside him as a fellow pastor, playing an integral role in their outreach. Beyond providing essential material support, they are dedicated to sharing the Word of God and providing a warm meal for the community every Sunday</p>
    </section>
    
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