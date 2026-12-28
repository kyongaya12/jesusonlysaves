<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
const goToSupport = () => router.push('/support')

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
  <div class="min-h-screen bg-white text-slate-900 flex flex-col font-sans overflow-x-hidden">
  
    <!-- HERO (Full Width) -->
    <header class="relative h-[480px] md:h-[580px] w-full bg-slate-900 overflow-hidden">
      <!-- Mobile Image -->
      <img 
        src="/src/assets/images/jesus-proclamation-mobile.png" 
        alt="Manhattan Proclamation Mobile" 
        class="block md:hidden w-full h-full object-cover object-center opacity-40" 
      />
      <!-- Desktop Image -->
      <img 
        src="/src/assets/images/jesus-proclamation.png" 
        alt="Manhattan Proclamation Desktop" 
        class="hidden md:block w-full h-full object-cover object-[center_75%] opacity-40" 
      />
      <!-- Overlay Content -->
      <!-- <div class="absolute inset-0 flex flex-col justify-center items-center text-center p-6 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/40">
        <h1 class="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter italic">
          Manhattan Proclamation
        </h1>
        <div class="h-2 w-28 bg-red-600 my-4 mx-auto"></div>
        <p class="text-white font-bold uppercase tracking-[0.4em] text-xs sm:text-base md:text-lg">
          Jesus is the Only Way to Salvation
        </p>
      </div> -->
    </header>

    <!-- MAIN WRAPPER WITH UNIFORM PADDING -->
    <main class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 flex-grow my-12"> 
      
      <!-- ROW 1: BELIEFS -->
      <section class="space-y-12">     
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">What We Believe</h2>
          <div class="h-1 w-20 bg-red-600 mx-auto"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div class="space-y-8 text-center lg:text-left">
            <h3 class="text-3xl font-black uppercase text-slate-800 italic">The Only Mediator</h3>
            <p class="text-xl text-slate-600 leading-relaxed">
              We believe that <strong class="text-slate-900 underline decoration-red-600 decoration-4">Jesus Christ</strong> is the only path to the salvation of the soul. 
            </p>
            <div class="w-full bg-slate-50 border-b border-gray-200 py-6 px-4">
    <div class="container mx-auto max-w-4xl text-center">
      <!-- Scripture Verse -->
      <blockquote class="text-slate-700 font-medium text-sm md:text-base italic mb-3">
        "Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved." 
        <span class="font-bold text-red-600 not-italic block mt-1">— Acts 4:12</span>
      </blockquote>

      <!-- Explanation -->
      <div class="text-slate-600 text-xs md:text-sm tracking-wide leading-relaxed font-semibold uppercase">
        <span class="text-red-600 font-bold">No Mary, No Saints, No other religions.</span> 
        Salvation is through a direct, personal connection in the name of 
        <span class="text-red-600 font-bold">Jesus Christ alone.</span>
      </div>
    </div>
  </div>
          </div>

          <div class="bg-slate-900 text-white p-8 md:p-16 rounded-3xl shadow-2xl relative">
            <p class="text-2xl md:text-4xl leading-tight font-serif italic relative z-10">
              "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
            </p>
            <p class="mt-8 font-black text-red-500 uppercase tracking-[0.4em] relative z-10">— JOHN 3:16</p>
          </div>
        </div>
      </section>

      <!-- Join Section -->
      <section class="py-8 px-6 bg-slate-50 rounded-3xl">
        <div class="max-w-4xl mx-auto text-center">
          <div class="inline-block text-4xl mb-4">🕊️</div>
          <h2 class="text-3xl font-black text-slate-900 uppercase mb-4">Join the Spiritual Territory</h2>
          <p class="text-lg text-slate-600 max-w-2xl mx-auto">
            We invite you to join our team in this spiritual journey. Together, we pray and act so that God's blessing flows through New York City and across the entire United States.
          </p>
        </div>
      </section>

      <!-- Leadership Section -->
      <section class="space-y-12">
        <div class="text-center mb-10">
          <span class="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block shadow-sm mb-4">
            Mission Leadership
          </span>
          <h2 class="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight italic leading-tight">
            Led by <br/>
            <span class="text-slate-800">Rev. Paul Kim (HeeBok Kim)</span>
          </h2>
        </div>

    <div class="flex flex-col items-center w-full space-y-8">
  <div class="w-full flex justify-center">
    <img 
      src="/src/assets/images/leader.png" 
      alt="Rev. Paul Kim" 
      class="w-full h-auto object-contain rounded-2xl border-4 border-slate-200 shadow-lg"
    />
  </div>

  <div class="text-slate-700 text-base sm:text-lg leading-relaxed space-y-4 w-full">
    <p>
      This global mission unites believers in confessing Jesus Christ as Lord. At its heart is the lifelong ministry of Rev. Paul Kim, who has dedicated over 50 years to street evangelism.
    </p>
    <p>
      Beginning his journey at 19 in South Korea, Rev. Kim spent years planting seeds of faith across Asia before moving to the United States. After a decade of faithful service in Elmhurst, he received a clear calling to bring the Gospel to the heart of Manhattan. For over 25 years, he has remained steadfast in this public witness. Today, his burden for the lost has expanded into a national effort spanning all 50 states.
    </p>
  </div>
</div>

      </section>

      <!-- THE BLOOD COVENANT SECTION -->
      <section class="pt-12">
        <div class="text-center mb-12">
          <span class="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block shadow-sm mb-4">
            Message
          </span>
          <h2 class="text-4xl md:text-6xl font-black tracking-tight text-slate-900 uppercase mb-4 italic">
            The Blood Covenant
          </h2>
          <p class="text-lg md:text-xl text-slate-500 font-light max-w-2xl mx-auto">
            Reclaiming the Gateways of America and New York City
          </p>
          <div class="flex items-center justify-center mt-8 space-x-4">
            <div class="h-0.5 w-16 bg-gradient-to-r from-transparent to-red-600"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-red-600"></div>
            <div class="h-0.5 w-16 bg-gradient-to-l from-transparent to-red-600"></div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <!-- LEFT COLUMN -->
          <div class="space-y-8">
            <div>
              <p class="text-xl leading-relaxed text-slate-700 first-letter:text-7xl first-letter:font-bold first-letter:text-red-600 first-letter:mr-3 first-letter:float-left">
                At <span class="font-bold text-red-600">JesusOnlySaves</span>, we believe we are living in a moment of profound spiritual urgency. Our nation stands at a crossroads, and the spiritual climate of our cities and states is being contested. We believe that America’s relationship with Jesus is vital for the entire world.
              </p>
              <p class="text-lg leading-relaxed text-slate-700 mt-6">
                If the light of the Gospel dims in America, the world will suffer; therefore, it is of the utmost importance that this nation be covered with the blood of Jesus to be sanctified and protected.
              </p>
            </div>

            <div class="group relative overflow-hidden rounded-[2rem] bg-slate-100 aspect-video flex items-center justify-center border-2 border-slate-200">
              <img src="/src/assets/images/repent.png" class="absolute inset-0 w-full h-full object-cover" alt="50 States Mission" />
            </div>

            <div class="space-y-6">
              <h3 class="text-3xl font-extrabold text-blue-900">The 50-State Mandate</h3>
              <p class="text-lg leading-relaxed text-slate-700">
                Our mission is a prophetic assignment to physically enter all 50 states to engage in <strong>Spiritual Mapping</strong>. By physically entering each state, we are declaring that the <strong>Divine Blood of Jesus</strong> is the boundary line that the destroyer cannot cross. We are binding the influence of territorial spirits and reclaiming the atmosphere for the Kingdom of Heaven.
              </p>
            </div>
            
            <div class="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-xl">
               <h4 class="text-red-900 font-bold mb-2">A Global Mandate</h4>
               <p class="text-red-800 leading-relaxed">
                 America holds a unique responsibility in the global spread of the Gospel. If we allow the enemy to occupy our territories, the global impact will be devastating.
               </p>
            </div>
             <div class="group relative overflow-hidden rounded-[2rem] bg-slate-100 aspect-video flex items-center justify-center border-2 border-slate-200">
              <img src="/src/assets/images/jesus-marching.png" class="absolute inset-0 w-full h-full object-cover" alt="NYC Gateway" />
            </div>
          </div>

          <!-- RIGHT COLUMN -->
          <div class="space-y-8">
            <div class="space-y-6">
              <h3 class="text-3xl font-extrabold text-slate-900">The New York City Gateway</h3>
              <p class="text-lg leading-relaxed text-slate-700">
                We recognize that certain locations hold a unique weight in the spirit. <strong>New York City</strong>, as a vital global hub, acts as a primary gateway for the entire world. What happens in the atmosphere of New York resonates across the globe.
              </p>
            </div>

           

           <div class="relative w-full h-150"> <!-- Add relative and height to the container -->
  <img 
    src="/src/assets/images/door-post-lamb-blood.png" 
    class="absolute inset-0 w-full h-full object-cover" 
    alt="NYC Gateway" 
  />
</div>
            

            <div class="space-y-6">
              <h3 class="text-2xl font-bold text-blue-900">Purification & The Great Awakening</h3>
              <p class="text-lg leading-relaxed text-slate-700">
                As we proclaim the name of <strong>Jesus Only Saves</strong>, we release a spiritual frequency that purifies the soil. This purification cleanses the land from defilement and makes a way for a Great Awakening that begins in our most vital cities and spreads to every state.
              </p>
              <p class="text-lg leading-relaxed text-red-600">
                We are making a way for the King of Glory to move freely from the streets of New York to the furthest corners of the 50 states.
              </p>
            </div>
          </div>
        </div>

        <div class="mt-16 text-center border-t border-slate-100 pt-12">
          <div class="inline-block px-10 py-5 bg-blue-900 text-white rounded-full shadow-lg">
            <p class="font-black tracking-[0.4em] uppercase text-sm">Apply the Blood • Jesus Only Saves</p>
          </div>
        </div>
      </section>

      <!-- ROW 2: Activities -->
      <section class="space-y-12">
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

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">      
          <a href="evangelism/new-york" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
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

          <a href="evangelism/usa" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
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

          <a href="ministries/homeless-outreach" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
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

          <a href="seminary" class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:border-red-200 group">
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

      <!-- Mission Gallery Section -->
      <section class="space-y-12">
        <div class="text-center space-y-2">
          <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">The Proclamation Mission </h2>
        </div>       

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="w-full">
            <img src="/src/assets/images/pray-for-people.jpg" alt="Mission 5" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
          <div class="w-full">
            <img src="/src/assets/images/street-minister.jpg" alt="Mission 6" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
          
          <div class="w-full">
            <img src="/src/assets/images/jesus1.jpg" alt="Mission 1" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
          <div class="w-full">
            <img src="/src/assets/images/jesus2.jpg" alt="Mission 2" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
          <div class="w-full">
            <img src="/src/assets/images/Street Evangelism musician.jpg" alt="Mission 3" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
          <div class="w-full">
            <img src="/src/assets/images/street-evangelism-brazilian.jpg" alt="Mission 4" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
          <div class="w-full">
            <img src="/src/assets/images/senior-pastor-in-outreach.jpg" alt="Mission 5" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
          <div class="w-full">
            <img src="/src/assets/images/street-outreach-spanish.jpg" alt="Mission 6" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
          </div>
        </div>
      </section>

    </main>

    <!-- FULL WIDTH STAND ON TRUTH BANNER -->
    <section class="w-full bg-slate-900 py-20 px-6 mt-16">
      <div class="max-w-4xl mx-auto">
        <div class="text-left space-y-6">
          <div class="inline-block bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Our Stand on Truth
          </div>
          
          <h3 class="text-2xl sm:text-3xl font-black text-white">
            Uncompromising Biblical Faith
          </h3>
          
          <div class="text-slate-300 text-lg leading-relaxed space-y-6">
            <p>
              We want to make it unequivocally clear that <strong>Jesus Only Proclamation</strong> is completely independent of and not affiliated with the World Council of Churches (WCC), the World Evangelical Alliance (WEA), or any ecumenical organizations that compromise biblical truth, promote religious pluralism, or teach that paths other than Jesus Christ can lead to salvation.
            </p>
            <p>
              We stand strictly upon the unchanging Word of God: salvation is found in no one else, for there is no other name under heaven given among men by which we must be saved (Acts 4:12).
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FULL WIDTH VISION BANNER -->
    <section class="w-full bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 text-white shadow-inner">
      <div class="max-w-4xl mx-auto text-center space-y-4">
        <h2 class="text-xs sm:text-sm font-bold tracking-widest text-red-400 uppercase">
          Our Vision
        </h2>
        <blockquote class="text-xl sm:text-2xl md:text-3xl font-medium leading-relaxed italic text-stone-100">
          "For I am not ashamed of the gospel, because it is the power of God that brings salvation to everyone who believes."
        </blockquote>
        <p class="text-sm sm:text-base text-stone-400 font-semibold tracking-wide">
          — Romans 1:16
        </p>
      </div>
    </section>

  </div>
</template>

<style scoped>
section {
  font-family: 'Noto Sans KR', sans-serif;
  -webkit-font-smoothing: antialiased;
}
</style>
