<template>
  <div class="w-full bg-white font-sans text-slate-900">

    <!-- 1. HERO BANNER -->
    <section class="relative w-full py-24 md:py-32 px-6 text-center bg-slate-900">
      <div 
        class="absolute inset-0 bg-cover bg-[center_top] opacity-40" 
        :style="{ backgroundImage: `url(${walkingJesusImg})` }"
      ></div>
      <div class="relative z-10 max-w-4xl mx-auto space-y-6">
        <span class="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-semibold border border-white/20 uppercase tracking-widest">
          Growing in Your Faith
        </span>
        <h1 class="text-4xl md:text-7xl font-black text-white tracking-tight">
          Your New Walk With Jesus
        </h1>
        <p class="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
          Now that you have accepted Jesus as your Lord and Savior, a wonderful new spiritual journey begins.
        </p>
      </div>
    </section>

    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      <!-- 2. THE THREE MAIN GIFTS (DETAILED COPY) -->
      <div class="max-w-3xl mx-auto space-y-24">
        <div class="text-center space-y-4">
          <span class="text-red-600 font-bold uppercase tracking-widest text-sm">The Father's Provision</span>
          <h2 class="text-3xl md:text-5xl font-black">Three Main Benefits of Believing</h2>
        </div>

        <!-- Gift 1: Salvation -->
        <div class="space-y-6">
          <img :src="salvationSoulImg" class="w-full h-auto rounded-3xl shadow-lg" />
          <h3 class="text-2xl font-bold text-red-900">1. Salvation of the Soul</h3>
          <p class="text-slate-700 text-lg leading-relaxed">
            Through the divine blood of Jesus, your sins are washed away. When you confess and believe, the wall of sin between you and the Father is broken down. Jesus' victory over death makes your eternal life possible.
          </p>
          <p class="text-sm font-bold text-red-700">— John 3:16 · Romans 10:9</p>
        </div>

        <!-- Gift 2: Baptism -->
        <div class="space-y-6">
          <img :src="holySpiritGiftImg" class="w-full h-auto rounded-3xl shadow-lg" />
          <h3 class="text-2xl font-bold text-red-900">2. The Baptism of the Holy Spirit</h3>
          <p class="text-slate-700 text-lg leading-relaxed">
            Jesus promised not to leave us as orphans. The Holy Spirit comes to live inside you, walking with you through daily life—comforting your heart, counseling your decisions, and guiding you away from sin.
          </p>
          <div class="bg-red-50 p-8 rounded-3xl border-l-8 border-red-800 shadow-sm">
            <h4 class="text-xl font-bold text-slate-900 mb-2">How to receive this gift:</h4>
            <p class="text-slate-700">
              After you are saved, this gift does not come automatically—<strong>you must ask for it.</strong> Pray to Jesus and confess your sins with a sincere heart. Invite Him to fill your body, which is His temple. The Father is faithful to give the Spirit to those who ask Him!
            </p>
          </div>
          <p class="text-sm font-bold text-red-700">— Acts 2:4 · John 14:26 · Luke 11:13</p>
        </div>

        <!-- Gift 3: Power -->
        <div class="space-y-6">
          <img :src="holySpiritPowerImg" class="w-full h-auto rounded-3xl shadow-lg" />
          <h3 class="text-2xl font-bold text-red-900">3. The Power of the Holy Spirit 🔥</h3>
          <p class="text-slate-700 text-lg leading-relaxed">
            Have you ever wondered why some believers can <strong>heal the sick, cast out demons, and prophesy</strong>? These power gifts truly exist. However, understand that <strong>not every believer receives them.</strong> They are typically manifested in mature believers refined through deep prayer.
          </p>
          <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 italic text-slate-600">
            "If you are going through an extreme trial, do not lose heart—that very trial may be the furnace where God forms your anointing."
          </div>
        </div>
      </div>

      <!-- 3. EVEN JESUS SECTION (FIXED: CONTROLLED SIZE) -->
<div class="max-w-4xl mx-auto mt-24 space-y-10 px-4">
  <div class="text-center space-y-3">
    <span class="inline-block bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">The Vital Command</span>
    <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Even Jesus Was Baptized with the Holy Spirit</h2>
  </div>

  <!-- Image Card Container: Limited width and centered -->
  <div class="max-w-2xl mx-auto">
    <div class="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white">
      <img :src="holySpiritBaptismImg" class="w-full h-auto block" alt="Jesus Baptism" />
      
      <!-- Small Scripture Overlay (Bottom Right) -->
      <div class="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-4 max-w-[240px] rounded-2xl shadow-lg border border-slate-200 hidden sm:block">
        <p class="text-red-700 font-bold text-[10px] mb-1">Matthew 3:16</p>
        <p class="text-slate-700 text-[10px] leading-relaxed italic">
          "As soon as Jesus was baptized, he went up out of the water. At that moment heaven was opened, and he saw the Spirit of God descending like a dove..."
        </p>
      </div>
    </div>
  </div>

  <!-- Teaching Text -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-4">
    <div class="space-y-4">
      <p class="text-lg text-slate-800 leading-relaxed">
        Even <strong>Jesus Himself</strong> received the baptism of the Holy Spirit and power before He began His Father's work. Until He was thirty, He lived an ordinary life.
      </p>
      <p class="text-base text-slate-600">
        Without it, a believer lacks spiritual covering—like a soldier sent out without armor—and walks outside the <strong>GPS of God</strong>.
      </p>
    </div>
    <div class="bg-red-50 p-6 rounded-2xl border border-red-100">
      <p class="text-slate-800 italic text-sm leading-relaxed mb-3">
        "God anointed Jesus of Nazareth with the Holy Spirit and power... He went around doing good and healing all who were under the power of the devil."
      </p>
      <p class="text-red-700 font-bold text-xs">— Acts 10:38</p>
    </div>
  </div>
</div>


      <!-- 4. THE PROMISE & TONGUES (FROM IMAGES) -->
      <section class="mt-40 space-y-16">
        <div class="relative w-full h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl">
          <img :src="baptismBannerImg" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 flex items-end p-12">
            <h2 class="text-4xl md:text-6xl font-black text-white">The Comforter & The Heavenly Language</h2>
          </div>
        </div>

        <div class="max-w-4xl mx-auto space-y-10 text-lg text-slate-700 leading-relaxed">
          <p>
            After Jesus died on the cross and rose victoriously from the dead, He stayed with His disciples for forty days. Before ascending back to the right hand of the Father, Jesus gave them a strict and vital command: <strong>do not leave Jerusalem, but wait for the Promise of the Father</strong> (Acts 1:4-5).
          </p>

          <div class="bg-red-50 p-8 rounded-3xl border-l-4 border-red-600 italic text-slate-800">
            "All of them were filled with the Holy Spirit and began to speak in other tongues as the Spirit enabled them." — Acts 2:4
          </div>

          <p>
            The Holy Spirit does not force His way in — <strong>you must recognize Him and invite Him to live inside your body</strong> (1 Corinthians 6:19).
          </p>

          <!-- Roles Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h5 class="font-bold text-red-900 mb-2">🕊️ Comforter & Counselor</h5>
              <p class="text-sm text-slate-500">Walking with us daily, comforting our hearts, and interceding for us.</p>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h5 class="font-bold text-red-900 mb-2">📖 Leading to All Truth</h5>
              <p class="text-sm text-slate-500">Opening our spiritual eyes to understand God's Word.</p>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h5 class="font-bold text-red-900 mb-2">🔥 Power Over Sin</h5>
              <p class="text-sm text-slate-500">Supernatural strength inside every believer helping us overcome temptation.</p>
            </div>
          </div>

          <!-- Two Types of Tongues -->
          <div class="space-y-8 pt-10">
            <h3 class="text-3xl font-black text-center">Two Types of Speaking in Tongues</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-4">
                <h4 class="font-bold text-xl text-slate-900">1. Known Language 🌍</h4>
                <p class="text-sm">Real earthly languages spoken publicly as a sign for unbelievers (Acts 2:5-11).</p>
              </div>
              <div class="bg-red-800 p-8 rounded-3xl text-white space-y-4 shadow-xl">
                <h4 class="font-bold text-xl">2. Unknown Language ★</h4>
                <p class="text-sm">A heavenly prayer language that builds up your faith and strengthens your spirit (Jude 1:20).</p>
              </div>
            </div>
          </div>

          <!-- Refreshing -->
          <div class="space-y-8 pt-10">
            <h3 class="text-3xl font-black text-center">The Benefit: Refreshing for Your Soul 🌊</h3>
            <div class="bg-red-50 p-8 rounded-3xl border border-red-100 italic text-center">
              "This is the resting place, let the weary rest; this is the place of repose." — Isaiah 28:11–12
            </div>
          </div>
        </div>

        <!-- Pillars -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto pt-10">
          <div class="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl text-center">
            <h3 class="font-black text-slate-900 uppercase text-sm mb-2">Kingdom Work</h3>
            <p class="text-xs text-slate-500">Soul-winning and loving neighbors.</p>
          </div>
          <div class="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl text-center">
            <h3 class="font-black text-slate-900 uppercase text-sm mb-2">The Extra Oil</h3>
            <p class="text-xs text-slate-500">Staying filled with the Spirit daily.</p>
          </div>
          <div class="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl text-center">
            <h3 class="font-black text-slate-900 uppercase text-sm mb-2">Finishing Well</h3>
            <p class="text-xs text-slate-500">Staying faithful to the end.</p>
          </div>
        </div>
      </section>
    </div>

<!-- 5. FINAL HERO (FIXED: SMOOTH BLEND) -->
<section class="mt-20 relative w-full py-32 md:py-48 bg-black text-center overflow-hidden">
  
  <!-- The Image Container -->
  <div class="absolute inset-0 flex justify-center">
    <div 
      class="relative h-full aspect-[16/9] bg-contain bg-no-repeat bg-center"
      :style="{ 
        backgroundImage: `url(${tenbride})`,
        maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
      }"
    >
      <!-- Subtle dark overlay to keep text readable -->
      <div class="absolute inset-0 bg-black/20"></div>
    </div>
  </div>
  
  <!-- Text Content -->
  <div class="relative z-10 text-white space-y-6 px-6">
    <h2 class="text-4xl md:text-7xl font-black drop-shadow-2xl">
      Keep Your Lamp Burning Bright
    </h2>
    <p class="text-xl md:text-3xl italic text-slate-200 font-medium drop-shadow-lg">
      "Welcome home, My faithful child."
    </p>
  </div>
</section>



  </div>
</template>

<script setup lang="ts">
import walkingJesusImg from '@/assets/images/walking-with-jesus.png'
import tenbride from '@/assets/images/10-bride-in-bible.png'
import salvationSoulImg from '@/assets/images/Salvation of the Soul.png'
import holySpiritGiftImg from '@/assets/images/baptism of the holy sprit.png'
import holySpiritPowerImg from '@/assets/images/empowerment of holy spirit.png'
import holySpiritBaptismImg from '@/assets/images/holy-sprit-baptism-require.png'
import baptismBannerImg from '@/assets/images/baptism-of-holy-sprit.png'
</script>
