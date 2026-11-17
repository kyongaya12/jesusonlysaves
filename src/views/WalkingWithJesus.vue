<template> 
<div class="w-full bg-white space-y-8 pb-12">
<section>
  <!-- 1. FULL WIDTH HERO BANNER (Place this right at the top of template) -->
<div class="relative w-full py-20 md:py-32 px-6 md:px-12 overflow-hidden rounded-none md:rounded-3xl bg-cover bg-[center_top] text-center shadow-md" :style="{ backgroundImage: `url(${walkingJesusImg})` }">
  
  <!-- Darker overlay so white text stands out clearly over the photo -->
  <div class="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px]"></div>

  <!-- Content (relative z-10 keeps it above the background overlay) -->
  <div class="relative z-10 max-w-4xl mx-auto space-y-6">
    
    <!-- Small Tag -->
    <span class="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm md:text-base font-semibold tracking-wider uppercase border border-white/20">
      Growing in Your Faith
    </span>

    <!-- Main Title (White text) -->
    <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
      Your New Walk With Jesus
    </h1>

    <!-- Subtitle / Paragraph (Light text) -->
    <p class="text-lg md:text-2xl text-slate-200 leading-relaxed max-w-3xl mx-auto drop-shadow">
      Now that you have accepted Jesus as your Lord and Savior, a wonderful new spiritual journey begins. Here is how to grow strong in your faith:
    </p>

  </div>
</div>


<!-- Spiritual Growth Cards Section -->
<div class="grid grid-cols-1 mt-16 md:grid-cols-2 gap-6 w-full">
  
  <!-- Card 1: Read God's Word Daily -->
  <div class="bg-white p-6 md:p-8 rounded-2xl  shadow-sm border border-slate-100 flex items-start gap-4 md:gap-6">
    <img 
      src="@/assets/images/bible-open-icon.png" 
      alt="Bible Icon" 
      class="w-[100px] h-[100px] object-contain flex-shrink-0" 
    />
    <div class="space-y-2">
      <h3 class="text-xl md:text-2xl font-bold text-slate-900">Read God's Word Daily</h3>
      <p class="text-base md:text-lg text-slate-800 leading-relaxed">
        Immerse yourself in the Holy Bible. If you are looking for where to start, the Gospel of John in the New Testament is especially easy to read and understand, revealing the deep love and heart of Jesus.
      </p>
    </div>
  </div>

  <!-- Card 2: Pray to the Father in Jesus' Name -->
  <div class="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 md:gap-6">
    <img 
      src="@/assets/images/lift-up-hand-pray-icon.png" 
      alt="Prayer Icon" 
      class="w-[100px] h-[100px] object-contain flex-shrink-0" 
    />
    <div class="space-y-2">
      <h3 class="text-xl md:text-2xl font-bold text-slate-900">Pray to the Father in Jesus' Name</h3>
      <p class="text-base md:text-lg text-slate-800 leading-relaxed">
        Talk to God the Father openly and honestly about everything. When you finish your prayers, always pray and close in Jesus' name, because He is our mediator and the only way to the Father.
      </p>
    </div>
  </div>

</div>


       
      </section>


<div class="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm">
  
 <!-- Left Side: Image -->
  <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md">
    <img 
      src="@/assets/images/holy-sprit-baptism-require.png" 
      alt="Baptism of the Holy Spirit" 
      class="w-full h-full object-cover"
    />
  </div>

  <!-- Right Side: Text Content -->
  <div class="space-y-6">
    
    <!-- Heading with optional icon -->
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold flex-shrink-0">
        +
      </div>
      <h3 class="text-2xl md:text-3xl font-bold text-red-900">
        You Need the Baptism of the Holy Spirit
      </h3>
    </div>

    <!-- Paragraph 1 -->
    <p class="text-base md:text-lg text-slate-800 leading-relaxed">
      Walk this spiritual path, you will face many temptations and trials from the world and sin. In our own human weakness, overcoming temptation is impossible. That is why receiving the <strong>baptism of the Holy Spirit</strong> is not just a nice experience—it is a vital command from Jesus.
    </p>

    <!-- Paragraph 2 -->
    <p class="text-base md:text-lg text-slate-800 leading-relaxed">
      You walk with the Holy Spirit, He leads you directly into the truth and gives you the supernatural power and grace you need to walk victoriously with Jesus every single day.
    </p>

  </div>

</div>


      <!-- Section 6: The Holy Spirit Banner & Teaching -->
      <section class="bg-white shadow-none rounded-none md:rounded-3xl p-6 sm:p-8 border-0 space-y-10">
        
        <!-- Large Holy Spirit / Divine Light Banner Image -->
      <div class="relative w-full h-80 sm:h-96 sm:rounded-2xl overflow-hidden shadow-none sm:shadow-md">
          <img 
            src="/src/assets/images/baptism-of-holy-sprit.png" 
            alt="Holy Spirit Divine Light" 
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent flex items-end p-6 sm:p-8">
            <div class="text-white">
              <span class="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                The Promise of the Father
              </span>
              <h2 class="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight">
                The Holy Spirit: Our Comforter & Guide
              </h2>
            </div>
          </div>
        </div>

        <div class="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base pt-2">
          <p>
            After Jesus died on the cross and rose victoriously from the dead, He stayed with His disciples for forty days. Before ascending back to the right hand of the Father, Jesus gave them a strict and vital command: <strong>do not leave Jerusalem, but wait for the Promise of the Father</strong> (Acts 1:4-5)—the baptism of the Holy Spirit.
          </p>
          <p>
            The disciples obeyed and stayed together in prayer. Then, the Day of Pentecost arrived, and the Holy Spirit came down with power!
          </p>

          <!-- Key Roles Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-1 text-sm">🕊️ The Comforter & Counselor</h3>
              <p class="text-xs text-slate-600">The Holy Spirit walks with us daily, comforting our hearts, giving divine counsel, and interceding for us.</p>
            </div>
            <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-1 text-sm">📖 Leading to All Truth</h3>
              <p class="text-xs text-slate-600">He opens our spiritual eyes to understand God's Word and keeps us walking securely on the narrow path of truth.</p>
            </div>
            <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-1 text-sm">🔥 Power Over Sin</h3>
              <p class="text-xs text-slate-600">He is the supernatural strength inside every believer helping us overcome temptation and walk away from sin.</p>
            </div>
          </div>

          <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-3">
            <h3 class="font-bold text-red-900 text-base">Not Just Saying "Lord, Lord"—Following His Way</h3>
            <p class="text-slate-700 text-sm">
              Jesus made it clear that simply calling Him "Lord, Lord" with our lips is not enough to enter the kingdom of heaven (Matthew 7:21). We must truly follow His way, obey His commands, and turn away from sin. 
            </p>
            <p class="text-slate-700 text-sm">
              In our own human strength, overcoming sin is impossible. But with the Holy Spirit walking with us and living inside us, we are given the grace and power to conquer temptation and live holy lives that honor God.
            </p>
          </div>
        </div>
      </section>

      <!-- Section 7: Spiritual Growth & Kingdom Work (Added to Complete Content) -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0 space-y-8">      
        <div class="text-center max-w-2xl mx-auto">
          <span class="inline-block bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            Spiritual Growth & Kingdom Work
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase italic">
            Walking in the Spirit Until the End
          </h2>
          <p class="text-slate-600 mt-2 text-sm sm:text-base">
            Salvation is just the beginning. As we grow in the Spirit, we are called to be active participants in God's harvest until He returns.
          </p>
        </div>

        <!-- Growth Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center font-black text-sm mb-4">
                🔥
              </div>
              <h3 class="font-bold text-slate-900 text-base mb-2">Engaged in Kingdom Work</h3>
              <p class="text-slate-600 text-xs leading-relaxed">
                Actively participating in soul-winning, loving our neighbors, and being a vital pillar in the body of Christ.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200 text-[11px] font-semibold text-amber-700">
              Matthew 28:19-20
            </div>
          </div>

          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center font-black text-sm mb-4">
                🪔
              </div>
              <h3 class="font-bold text-slate-900 text-base mb-2">The Oil That Never Burns Out</h3>
              <p class="text-slate-600 text-xs leading-relaxed">
                Like the wise virgins waiting for the Bridegroom with extra oil, we must stay filled with the Holy Spirit and remain watchful.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200 text-[11px] font-semibold text-amber-700">
              Matthew 25:1-13
            </div>
          </div>

          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div class="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center font-black text-sm mb-4">
                👑
              </div>
              <h3 class="font-bold text-slate-900 text-base mb-2">Finishing Well</h3>
              <p class="text-slate-600 text-xs leading-relaxed">
                Staying faithful to the end so we can hear our Master say: "Well done, good and faithful servant."
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200 text-[11px] font-semibold text-amber-700">
              Matthew 25:21
            </div>
          </div>

        </div>
</section>
        
<section>
        <!-- 1. FULL WIDTH HERO BANNER (Place this right at the top of template) -->
<div class="relative w-full py-20 md:py-32 px-6 md:px-12 overflow-hidden rounded-none md:rounded-3xl bg-cover bg-[center_top] text-center shadow-md" :style="{backgroundImage: `url(${tenbride})` }">
  
  <!-- Darker overlay so white text stands out clearly over the photo -->
  <div class="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px]"></div>

  <!-- Content (relative z-10 keeps it above the background overlay) -->
  <div class="relative z-10 max-w-4xl mx-auto space-y-6">
    
    <!-- Small Tag -->
    <span class="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm md:text-base font-semibold tracking-wider uppercase border border-white/20">
      The Bridegroom is Coming
    </span>

    <!-- Main Title (White text) -->
    <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
      Keep Your Lamp Burning Bright
    </h1>

    <!-- Subtitle / Paragraph (Light text) -->
    <p class="text-lg md:text-2xl text-slate-200 leading-relaxed max-w-3xl mx-auto drop-shadow">
     "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven." Keep walking in obedience, fueled by His daily grace, until the glorious day of His return!
    </p>
      <div class="pt-4 border-t border-white/20 text-sm sm:text-base italic font-medium text-white">
            "May our lamps never grow dim, our faith never waver, and our lives forever glorify the King until we finally hear Him say, 'Welcome home, My faithful child.'"
          </div>
  </div>
</div>
</section>

</div>
</template>

<script setup>
import walkingJesusImg from '@/assets/images/walking-with-jesus.png'
import tenbride from '@/assets/images/10-bride-in-bible.png'
</script>
<style scoped>
</style>