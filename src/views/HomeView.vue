<script setup lang="ts">
import { useRouter } from 'vue-router'


const router = useRouter()
const goToSupport = () => router.push('/support')

// Using relative paths to your images folder as seen in your sidebar
// const photos = [
//   "/src/assets/images/jesus1.jpg",
//   "/src/assets/images/jesus2.jpg",
//   "/src/assets/images/jesus3.jpg",
//   "/src/assets/images/jesus4.jpg",
//   "/src/assets/images/jesus5.jpg",
//   "/src/assets/images/jesus6.jpg",
//   "/src/assets/images/jesus7.jpg",
//   "/src/assets/images/jesus8.jpg"
// ]
const photos = [
  "/images/jesus1.jpg",
  "/images/jesus2.jpg",
  "/images/jesus3.jpg",
  "/images/jesus4.jpg",
  "/images/jesus5.jpg",
  "/images/jesus6.jpg",
  "/images/jesus7.jpg",
  "/images/jesus8.jpg"
]
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
  
     <!-- HERO -->
    
   <header class="relative h-[380px] md:h-[550px] w-full bg-slate-900 overflow-hidden">
  
  <!-- Mobile Image (Shown on small screens) -->
  <img 
    src="/src/assets/images/jesus-proclamation-mobile.png" 
    alt="Manhattan Proclamation Mobile" 
    class="block md:hidden w-full h-full object-cover object-center opacity-40" 
  />

  <!-- Desktop Image (Shown on medium screens and up) -->
  <img 
    src="/src/assets/images/jesus-proclamation.png" 
    alt="Manhattan Proclamation Desktop" 
    class="hidden md:block w-full h-full object-cover object-[center_75%] opacity-40" 
  />

  <!-- Overlay Content -->
  <div class="absolute inset-0 flex flex-col justify-center items-center text-center p-6 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/40">
    <h1 class="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter italic">
      Manhattan Proclamation
    </h1>
    <div class="h-2 w-28 bg-red-600 my-4 mx-auto"></div>
    <p class="text-white font-bold uppercase tracking-[0.4em] text-xs sm:text-base md:text-lg">
      Jesus is the Only Way to Salvation
    </p>
  </div>
</header>

    <!-- MAIN CONTENT -->
  
     <!-- px-0 on mobile, px-6 on desktop -->
<main class="max-w-7xl mx-auto px-0 md:px-6 space-y-12 flex-grow w-full"> 
      <!-- ROW 1: BELIEFS -->
      <section class="space-y-12 mt-24">     
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">What We Believe</h2>
          <div class="h-1 w-20 bg-red-600 mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
         <div class="space-y-8 text-center lg:text-left px-4 md:px-0">
            <h3 class="text-3xl font-black uppercase text-slate-800 italic">The Only Mediator</h3>
            <p class="text-xl text-slate-600 leading-relaxed">
              We believe that <strong class="text-slate-900 underline decoration-red-600 decoration-4">Jesus Christ</strong> is the only path to the salvation of the soul. 
            </p>
            <div class="p-6 bg-slate-50 rounded-2xl border-l-8 border-red-600">
              <p class="font-bold text-slate-800">
                There is no other god, and no other name by which man can be saved.
              </p>
            </div>
          </div>

          <div class="bg-slate-900 text-white p-10 md:p-16 rounded-none md:rounded-[3rem] shadow-2xl relative">
            <p class="text-2xl md:text-4xl leading-tight font-serif italic relative z-10">
              "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
            </p>
            <p class="mt-8 font-black text-red-500 uppercase tracking-[0.4em] relative z-10">— JOHN 3:16</p>
          </div>
                   
        </div>
      </section>

 <!-- Join Section -->
  <section class="py-12 px-6 bg-slate-50">
    <div class="max-w-4xl mx-auto text-center">
      <div class="inline-block text-4xl mb-4">🕊️</div>
      <h2 class="text-3xl font-black text-slate-900 uppercase mb-4">Join the Spiritual Territory</h2>
      <p class="text-lg text-slate-600 max-w-2xl mx-auto">
        We invite you to join our team in this spiritual journey. Together, we pray and act so that God's blessing flows through New York City and across the entire United States.
      </p>
    </div>
  </section>

 
  <section class="my-12 bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200">
    <!-- Centered Header Section -->
    <div class="text-center mb-10">
      <span class="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block shadow-sm mb-4">
        Mission Leadership
      </span>
      <h2 class="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight italic leading-tight">
        Led by <br/>
        <span class="text-black-600">Rev. Paul Kim (HeeBok Kim)</span>
      </h2>
    </div>

    <!-- Content Section (Image + Text) -->
    <div class="flow-root">
      <!-- Image with Float Left -->
      <div class="float-left mr-8 mb-4 w-full sm:w-72 lg:w-80 rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-slate-100">
        <img 
          src="/src/assets/images/leader.png" 
          alt="Rev. Paul Kim" 
          class="w-full h-auto object-cover"
        />
      </div>

      <!-- Text Content -->
      <div class="text-slate-700 text-base sm:text-lg leading-relaxed space-y-4">
       <p>This global mission unites believers in confessing Jesus Christ as Lord. At its heart is the lifelong ministry of Rev. Paul Kim, who has dedicated over 50 years to street evangelism.</p> 

<p>Beginning his journey at 19 in South Korea, Rev. Kim spent years planting seeds of faith across Asia before moving to the United States. After a decade of faithful service in Elmhurst, he received a clear calling to bring the Gospel to the heart of Manhattan. For over 20 years, he has remained steadfast in this public witness. Today, his burden for the lost has expanded into a national effort spanning all 50 states.</p>
      </div>
    </div>
  </section>

</main>

      
  


  <main>   
 <div class="bg-white font-sans antialiased text-slate-900">
    <div class="max-w-7xl mx-auto px-6 py-12 md:py-4">
      
      <!-- Main Title Section -->
      <header class="mb-16 border-b border-slate-100 pb-12">
        <h1 class="text-4xl md:text-6xl font-black tracking-tighter text-black-600 uppercase mb-4">
          The Blood Covenant
        </h1>
        <p class="text-xl md:text-2xl text-slate-500 font-light">
          Reclaiming the Gateways of America and New York City
        </p>
      </header>

      <!-- TWO COLUMN ARTICLE START -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        <!-- LEFT COLUMN -->
        <div class="space-y-8">
          <section>
            <p class="text-xl leading-relaxed text-slate-700 first-letter:text-7xl first-letter:font-bold first-letter:text-red-600 first-letter:mr-3 first-letter:float-left">
              At <span class="font-bold text-red-600">JesusOnlySaves</span>, we believe we are living in a moment of profound spiritual urgency. Our nation stands at a crossroads, and the spiritual climate of our cities and states is being contested. We believe that America’s relationship with Jesus is vital for the entire world.
            </p>
            <p class="text-lg leading-relaxed text-slate-700 mt-6">
              If the light of the Gospel dims in America, the world will suffer; therefore, it is of the utmost importance that this nation be covered with the blood of Jesus to be sanctified and protected.
            </p>
          </section>

          <!-- IMAGE SPACE #1 (e.g., 50 States Map or Spiritual Mapping Visual) -->
          <div class="group relative overflow-hidden rounded-[2rem] bg-slate-100 aspect-video flex items-center justify-center border-2 border-dashed border-slate-300">
            <div class="text-center p-6">
              <svg class="mx-auto h-12 w-12 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="text-slate-500 font-medium">Image Space: 50 States Mission</p>
              <p class="text-slate-400 text-xs mt-1">Suggested: Prophetic Map or Team in Prayer</p>
            </div>
            <!-- Replace <img> src here -->
            <img src="/src/assets/images/street-evanglism-ny1.jpg" class="absolute inset-0 w-full h-full object-cover" alt="50 States Mission" />
          </div>

          <section class="space-y-6">
            <h2 class="text-3xl font-extrabold text-blue-900">The 50-State Mandate</h2>
            <p class="text-lg leading-relaxed text-slate-700">
              Our mission is a prophetic assignment to physically enter all 50 states to engage in <strong>Spiritual Mapping</strong>. By physically entering each state, we are declaring that the <strong>Divine Blood of Jesus</strong> is the boundary line that the destroyer cannot cross. We are binding the influence of territorial spirits and reclaiming the atmosphere for the Kingdom of Heaven.
            </p>
          </section>
          
          <section class="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-xl">
             <h3 class="text-red-900 font-bold mb-2">A Global Mandate</h3>
             <p class="text-red-800 leading-relaxed">
               America holds a unique responsibility in the global spread of the Gospel. If we allow the enemy to occupy our territories, the global impact will be devastating.
             </p>
          </section>
        </div>

        <!-- RIGHT COLUMN -->
        <div class="space-y-8">
          <section class="space-y-6">
            <h2 class="text-3xl font-extrabold text-black-600">The New York City Gateway</h2>
            <p class="text-lg leading-relaxed text-slate-700">
              We recognize that certain locations hold a unique weight in the spirit. <strong>New York City</strong>, as a vital global hub, acts as a primary gateway for the entire world. What happens in the atmosphere of New York resonates across the globe.
            </p>
          </section>

          <!-- IMAGE SPACE #2 (e.g., New York City Gateway or Prayer at the Lintel) -->
          <div class="group relative overflow-hidden rounded-[2rem] bg-slate-100 aspect-video flex items-center justify-center border-2 border-dashed border-slate-300">
            <div class="text-center p-6">
              <svg class="mx-auto h-12 w-12 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="text-slate-500 font-medium">Image Space: NYC Gateway</p>
              <p class="text-slate-400 text-xs mt-1">Suggested: NYC Skyline or Prophetic Intercession</p>
            </div>
            <!-- Replace <img> src here -->
            <img src="/src/assets/images/street-evanglism-ny2.jpg" class="absolute inset-0 w-full h-full object-cover" alt="NYC Gateway" />
          </div>

          <!-- Scripture Spotlight: Exodus 12:23 -->
          <section class="bg-blue-900 text-white py-12 px-8 my-8 text-center rounded-[2.5rem] shadow-xl shadow-blue-200">
            <p class="text-xl md:text-2xl italic leading-relaxed font-serif mb-6">
              "For the Lord will pass through to smite the Egyptians; and when he seeth the blood upon the lintel... the Lord will pass over the door, and will not suffer the destroyer to come in."
            </p>
            <p class="font-black text-blue-300 tracking-[0.3em] uppercase text-xs">— Exodus 12:23</p>
          </section>

          <section class="space-y-6">
            <h2 class="text-2xl font-bold text-blue-900">Purification & The Great Awakening</h2>
            <p class="text-lg leading-relaxed text-slate-700">
              As we proclaim the name of <strong>Jesus Only Saves</strong>, we release a spiritual frequency that purifies the soil. This purification cleanses the land from defilement and makes a way for a Great Awakening that begins in our most vital cities and spreads to every state.
            </p>
            <p class="text-lg leading-relaxed text-red-600">
              We are making a way for the King of Glory to move freely from the streets of New York to the furthest corners of the 50 states.
            </p>
          </section>
        </div>
      </div>

      <!-- Full Width Bottom Section -->
      <section class="mt-20 text-center border-t border-slate-100 pt-16">
        <div class="inline-block px-10 py-5 bg-blue-900 text-white rounded-full shadow-lg">
          <p class="font-black tracking-[0.4em] uppercase text-sm">Apply the Blood • Jesus Only Saves</p>
        </div>
      </section>

    </div>
  </div>





  
<!-- ROW 2: Activities-->
      <section class="space-y-12 mt-24">
  <!-- Section Header -->
    <div class="text-center max-w-3xl mx-auto mb-16">
      <span class="inline-block bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
        Join Our Mission
      </span>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase italic">
        Our Activities & Outreach
      </h2>
      <p class="text-slate-600 mt-4 text-base sm:text-lg">
        All our members are volunteers from different nations. If you want to join what we believe, you are welcome to be part of the team!
      </p>
    </div>

    <!-- 4 Cards Grid with Clickable Links -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">      
      <!-- Card 1: NYC Proclamation (Links to Home / NYC page) -->
      <a href="evangelism/new-york"  class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          🗽
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          NYC Proclamation
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Saturdays: 10AM – 2PM
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Jesus proclamation in New York City every week.
        </p>
      </a>

  <!-- Card 2: 50 States Nation Tour (Links to tour page) -->
      <a href="evangelism/usa"  class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          🚐
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          50 States Tour
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Nationwide Mission
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Proclaiming Jesus across all 50 states (Tour starts at 15+ members).
        </p>
      </a>


      <!-- Card 3: Homeless Outreach (Links to homeless page) -->
      <a href="ministries/homeless-outreach"  class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          🤝
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          Homeless Outreach
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Serving the Community
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Sharing the love of Christ and practical help with those in need.
        </p>
      </a>

    
      <!-- Card 4: Bible College (Links to bible college page) -->
      <a href="seminary"  class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
        <div class="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
          📖
        </div>
        <h3 class="text-lg font-black uppercase tracking-wider text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
          Bible College
        </h3>
        <p class="text-red-600 font-bold text-sm mb-1">
          Spiritual Growth
        </p>
        <p class="text-slate-500 text-xs leading-relaxed">
          Equipping believers with sound doctrine and the uncompromising Word of God.
        </p>
      </a>

    </div>
 
</section>
</main>

<!-- 1. Outer Container: Full width, black background -->
<div class="w-full bg-slate-900 py-26 px-6 mt-16">
  
  <!-- 2. Inner Wrapper: Constrained width, centered in the page -->
  <div class="max-w-4xl mx-auto">
    
    <!-- 3. Text Block: Left-aligned content -->
    <div class="text-left space-y-6">
      <div class="inline-block bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
        Our Stand on Truth
      </div>
      
      <h3 class="text-2xl font-black text-white">
        Uncompromising Biblical Faith
      </h3>
      
      <div class="text-slate-300 text-1xl leading-relaxed space-y-6">
        <p>
          We want to make it unequivocally clear that <strong>Jesus Only Proclamation</strong> is completely independent of and not affiliated with the World Council of Churches (WCC), the World Evangelical Alliance (WEA), or any ecumenical organizations that compromise biblical truth, promote religious pluralism, or teach that paths other than Jesus Christ can lead to salvation.
        </p>
        <p>
          We stand strictly upon the unchanging Word of God: salvation is found in no one else, for there is no other name under heaven given among men by which we must be saved (Acts 4:12).
        </p>
      </div>
    </div>
    
  </div>
</div>


<!-- 
<main class="max-w-7xl mx-auto px-0 md:px-6 space-y-12 flex-grow w-full">
 
     
      <section class="space-y-12 pt-12 mb-24">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Mission Gallery</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-0 gap-y-4 md:gap-6">
          <div v-for="(img, i) in photos" :key="i" class="w-full">
            <img :src="img" class="w-full h-auto block" />
          </div>
        </div>
      </section>

     
 
    </main> -->

     <div class="max-w-7xl mx-auto px-4 py-12">
    
    <!-- 
      grid-cols-1: 1 column on mobile (6 rows total)
      md:grid-cols-2: 2 columns on desktop (3 rows total)
      gap-4: spacing between images
    -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      
      <!-- ROW 1 -->
      <div class="w-full">
        <img src="/src/assets/images/jesus1.jpg" alt="Mission 1" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/jesus2.jpg" alt="Mission 2" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>

      <!-- ROW 2 -->
      <div class="w-full">
        <img src="/src/assets/images/jesus3.jpg" alt="Mission 3" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/jesus4.jpg" alt="Mission 4" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>

      <!-- ROW 3 -->
      <div class="w-full">
        <img src="/src/assets/images/jesus5.jpg" alt="Mission 5" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/jesus6.jpg" alt="Mission 6" class="w-full h-auto rounded-2xl shadow-sm" />
      </div>

    </div>
  </div>

   

  </div>
</template>

<style scoped>
/* Optional: Smooth font rendering */
section {
  font-family: 'Noto Sans KR', sans-serif;
  -webkit-font-smoothing: antialiased;
}
</style>