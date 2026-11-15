<template>
  <div class="bg-slate-50 min-h-screen font-sans">
    <!-- Header Section -->
    <div class="bg-blue-900 text-white py-28 px-6 relative overflow-hidden">
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <!-- New Mission-Focused Title -->
        <h2 class="text-blue-400 font-bold uppercase tracking-[0.2em] mb-4 text-sm md:text-base">
          To the Ends of the Earth
        </h2>
        <h1 class="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">
          A Life for the Gospel
        </h1>
        <p class="text-xl md:text-2xl opacity-90 font-light leading-relaxed max-w-3xl mx-auto">
          From a childhood in South Korea to the mission fields of Asian countries and the streets of New York City, reaching all nations with the Gospel.
        </p>
      </div>
      <!-- Decorative background element -->
      <div class="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-800 rounded-full opacity-20 blur-3xl"></div>
    </div>

    <div class="max-w-6xl mx-auto px-6 -mt-12 pb-20">
      <!-- Main Bio Card -->
      <div class="bg-white rounded-3xl shadow-xl overflow-hidden mb-16 border border-gray-100">
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <!-- Image Side -->
          <div class="bg-gray-100 h-[450px] lg:h-auto flex items-center justify-center relative group">
            <div class="text-center p-12">
        <img src="/src/assets/images/pastor-and-his-wife.jpg" class="object-cover" /> 
              <Users class="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <p class="text-gray-500 font-medium italic">Rev. Paul Kim & Rev. Dr. Kim</p>
            </div>
            <div class="absolute bottom-6 left-6 bg-white/90 backdrop-blur text-blue-900 px-5 py-2 rounded-xl text-sm font-bold shadow-md border border-blue-100">
              Jesus Only Proclamation
            </div>
          </div>

          <!-- Text Side -->
          <div class="p-8 md:p-14 space-y-6">
            <div class="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest">
              <Globe class="w-4 h-4" /> Multi-National Outreach
            </div>
            <h2 class="text-4xl font-bold text-blue-900">Rev. Paul Kim</h2>
            <p class="text-gray-700 text-lg leading-relaxed">
              Rev. Paul Kim is a man driven by a single passion: <strong>Jesus Only.</strong> With a ministry spanning five decades, his journey is a testament to God's faithfulness—overcoming persecution and arrest in China to bring the light of the Gospel to the most crowded corners of the world.
            </p>
            <p class="text-gray-700 text-lg leading-relaxed">
              Alongside his wife, an ordained Reverend with a <strong>Ph.D. in Psychology</strong>, they lead a multi-faceted ministry that balances bold public proclamation with deep spiritual care and academic training at their Bible College.
            </p>
            
            <!-- Bottom Banner/Circle Buttons -->
            <div class="pt-8 flex flex-wrap items-center gap-6 border-t border-gray-100">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg">
                  <Flag class="w-6 h-6" />
                </div>
                <span class="text-sm font-bold text-gray-800 uppercase tracking-tight">Jesus Only<br/>Proclamation</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Globe class="w-6 h-6" />
                </div>
                <span class="text-sm font-bold text-gray-800 uppercase tracking-tight">All Nations<br/>Outreach</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Heart class="w-6 h-6" />
                </div>
                <span class="text-sm font-bold text-gray-800 uppercase tracking-tight">Homeless<br/>Ministry</span>
              </div>
            </div>
          </div>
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

      <!-- Impact Pillars -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div v-for="(pillar, index) in pillars" :key="index" class="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 flex gap-6">
          <div class="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
            <component :is="pillar.icon" class="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h4 class="text-xl font-bold text-gray-900 mb-2">{{ pillar.title }}</h4>
            <p class="text-gray-600 leading-relaxed">{{ pillar.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  MapPin, BookOpen, Users, Flag, Heart, 
  ShieldAlert, Coffee, Globe, Award 
} from 'lucide-vue-next';

const timeline = [
  {
    year: "Age 5-19",
    title: "The Early Call",
    description: "From childhood Sunday school in South Korea to becoming a bold evangelist by age 19.",
  },
  {
    year: "Missionary",
    title: "Asian Countries",
    description: "Served as a missionary across Asia, standing firm even when arrested in China for the Gospel.",
  },
  {
    year: "NYC",
    title: "Reaching All Nations",
    description: "Moved to Queens 20 years ago, expanding the ministry to embrace people of all nationalities.",
  },
  {
    year: "Today",
    title: "50-State Tour",
    description: "Proclaiming Jesus across the USA and serving the homeless in the heart of Manhattan.",
  }
];

const pillars = [
  {
    title: "Homeless Outreach",
    description: "Bringing food, prayer, and the love of Jesus to those living on the streets of New York City.",
    icon: Coffee
  },
  {
    title: "Bible College",
    description: "16 years of training disciples and ministers to carry the fire of the Gospel to the world.",
    icon: BookOpen
  }
];
</script>
a few seconds ago
