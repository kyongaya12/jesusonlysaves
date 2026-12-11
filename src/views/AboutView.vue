io.vue
<template>
  <div class="bg-slate-50 min-h-screen font-sans">
    <!-- Header Section -->
    <div class="bg-blue-900 text-white py-28 px-6 relative overflow-hidden">
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <h2 class="text-blue-400 font-bold uppercase tracking-[0.2em] mb-4 text-sm md:text-base">
          To the Ends of the Earth
        </h2>
        <h1 class="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">
          A Life for the Gospel
        </h1>
        <p class="text-xl md:text-2xl opacity-90 font-light leading-relaxed max-w-3xl mx-auto">
          From South Korea to the mission fields of China and the streets of New York City, proclaiming that Jesus Only Saves.
        </p>
      </div>
      <div class="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-800 rounded-full opacity-20 blur-3xl"></div>
    </div>

    <div class="max-w-6xl mx-auto px-6 -mt-12 pb-20">
      <!-- Main Bio Card -->
      <div class="bg-white rounded-[2rem] shadow-xl overflow-hidden mb-16 border border-gray-100">
        <!-- The Grid ensures both columns are equal height -->
        <div class="grid grid-cols-1 lg:grid-cols-2">
          
          <!-- LEFT SIDE: The Gray Section -->
          <!-- 1. Removed fixed h-[450px] to allow it to match the right side height -->
          <!-- 2. 'flex flex-col' with 'justify-center' keeps content centered vertically -->
          <div class="bg-gray-100 p-8 md:p-12 lg:p-16 flex flex-col items-center justify-center">
            
            <!-- Image Card Container -->
            <div class="bg-white p-4 rounded-2xl shadow-sm w-full max-w-sm">
              <img 
                src="/src/assets/images/pastor-and-his-wife.png" 
                alt="Rev. Paul Kim and his wife" 
                class="w-full object-cover rounded-xl shadow-md mb-4" 
              /> 
              <p class="text-gray-500 font-medium italic text-center text-sm">
                Rev. Paul Kim & Rev. Dr. Kim
              </p>
            </div>

            <!-- Floating Button Style -->
            <button class="mt-8 bg-white text-blue-900 px-8 py-2.5 rounded-xl text-sm font-bold shadow-md border border-blue-50 hover:shadow-lg transition-shadow">
              Jesus Only Saves
            </button>
          </div>

          <!-- RIGHT SIDE: The Text Section -->
          <div class="p-8 md:p-14 lg:p-20 space-y-6 flex flex-col justify-center bg-white">
            <h2 class="text-4xl font-bold text-blue-900">Rev. Paul Kim</h2>
            
            <div class="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                <span class="font-bold text-gray-900">Rev. Paul Kim</span> is a man driven by a single, unwavering passion: <strong>Jesus Only Saves.</strong> With a ministry spanning five decades, his journey is a testament to God's faithfulness—overcoming persecution and arrest in China to bring the light of the Gospel to the most crowded corners of the world.
              </p>
              <p>
                Alongside him is his wife, an ordained pastor and his constant partner in ministry. Since the day they were married, she has stood by his side on the front lines of evangelism. Together, they lead a multi-faceted ministry that balances bold public proclamation with deep spiritual care and academic training at their Bible College.
              </p>
            </div>
            
            <!-- Bottom Icons -->
            <div class="pt-10 flex flex-wrap items-center gap-8 border-t border-gray-100">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-md">
                  <Flag class="w-5 h-5" />
                </div>
                <span class="text-xs font-black text-gray-800 uppercase tracking-widest leading-tight">Jesus Only<br/>Saves</span>
              </div>
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Globe class="w-5 h-5" />
                </div>
                <span class="text-xs font-black text-gray-800 uppercase tracking-widest leading-tight">All Nations<br/>Outreach</span>
              </div>
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Heart class="w-5 h-5" />
                </div>
                <span class="text-xs font-black text-gray-800 uppercase tracking-widest leading-tight">Homeless<br/>Ministry</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tuesday Prayer House & Pillars Section -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div class="md:col-span-2 bg-blue-900 text-white p-10 rounded-3xl shadow-lg relative overflow-hidden">
          <div class="relative z-10">
            <div class="flex items-center gap-4 mb-4">
              <div class="bg-blue-500 p-3 rounded-xl text-white">
                <Users class="w-8 h-8" />
              </div>
              <h3 class="text-2xl font-bold">Tuesday Prayer House</h3>
            </div>
            <p class="text-blue-100 text-lg leading-relaxed mb-6">
              Led by Rev. Dr. Kim, our weekly Prayer House is a cornerstone of our ministry. Every Tuesday, we gather at the church to intercede for the lost, the city, and the nations. If you feel called to join this prayer group, you are warmly invited.
            </p>
            <div class="inline-block bg-white text-blue-900 px-6 py-3 rounded-full font-bold text-sm">
              Join us every Tuesday
            </div>
          </div>
          <div class="absolute top-0 right-0 opacity-10">
            <Heart class="w-64 h-64 -mr-20 -mt-20" />
          </div>
        </div>

        <div class="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <div class="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
            <BookOpen class="w-8 h-8 text-blue-600" />
          </div>
          <h4 class="text-xl font-bold text-gray-900 mb-2">Bible College</h4>
          <p class="text-gray-600 leading-relaxed">
            16 years of training disciples and ministers to carry the fire of the Gospel to the world.
          </p>
        </div>
      </div>

      <!-- Timeline Section -->
      <div class="mb-20">
        <h3 class="text-2xl font-bold text-center text-blue-900 mb-12 uppercase tracking-widest">The Journey of Faith</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(item, index) in timeline" :key="index" class="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
            <div class="text-blue-600 font-black text-xl mb-2">{{ item.year }}</div>
            <h4 class="font-bold text-gray-900 mb-3">{{ item.title }}</h4>
            <p class="text-gray-600 text-sm leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  BookOpen, Users, Flag, Heart, Globe 
} from 'lucide-vue-next';

const timeline = [
  {
    year: "Age 5-19",
    title: "The Early Call",
    description: "From childhood Sunday school in South Korea to becoming a bold evangelist by age 19.",
  },
  {
    year: "Missionary",
    title: "China & Asia",
    description: "Served as a missionary across Asia, standing firm even when arrested in China for the Gospel.",
  },
  {
    year: "NYC",
    title: "Reaching All Nations",
    description: "Moved to Queens 20 years ago, expanding the ministry to embrace people of all nationalities.",
  },
  {
    year: "Today",
    title: "Jesus Only Saves",
    description: "Proclaiming Jesus across the 50 states and serving the homeless in the heart of Manhattan.",
  }
];
</script>