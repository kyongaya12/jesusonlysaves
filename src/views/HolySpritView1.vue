<template>
  <div class="w-full bg-white">

    <!-- 1. HERO BANNER -->
    <section>
      <div class="relative w-full py-20 md:py-32 px-6 md:px-12 overflow-hidden bg-cover bg-[center_top] text-center" :style="{ backgroundImage: `url(${walkingJesusImg})` }">
        <div class="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px]"></div>
        <div class="relative z-10 max-w-4xl mx-auto space-y-6">
          <span class="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm md:text-base font-semibold tracking-wider uppercase border border-white/20">
            Growing in Your Faith
          </span>
          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
            Your New Walk With Jesus
          </h1>
          <p class="text-lg md:text-2xl text-slate-200 leading-relaxed max-w-3xl mx-auto drop-shadow">
            Now that you have accepted Jesus as your Lord and Savior, a wonderful new spiritual journey begins. Here is how to grow strong and walk in His power.
          </p>
        </div>
      </div>

      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- 2. FIRST STEPS (Daily Growth Cards) -->
        <div class="text-center space-y-3 mt-16">
          <span class="inline-block bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            First Steps of Faith
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How to Grow Strong in Your New Life
          </h2>
        </div>

        <div class="grid grid-cols-1 mt-8 md:grid-cols-2 gap-6 w-full">
          <div class="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 md:gap-6">
            <div class="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div class="space-y-2">
              <h3 class="text-xl font-bold text-slate-900">Read God's Word Daily</h3>
              <p class="text-slate-700 leading-relaxed">Immerse yourself in the Bible. Start with the Gospel of John to understand the heart of Jesus.</p>
            </div>
          </div>
          <div class="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 md:gap-6">
            <div class="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-red-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c.5 0 1 .3 1.2.8l1.3 3.2c.3.8.5 1.7.5 2.5v3l2.5 4.5c.3.6.5 1.3.5 2V20a1 1 0 0 1-1 1h-3.2a1 1 0 0 1-.9-.6L12 18l-1.9 2.4a1 1 0 0 1-.9.6H6a1 1 0 0 1-1-1v-2c0-.7.2-1.4.5-2L8 11.5v-3c0-.8.2-1.7.5-2.5l1.3-3.2C10 2.3 10.5 2 11 2h1z"/>
              </svg>
            </div>
            <div class="space-y-2">
              <h3 class="text-xl font-bold text-slate-900">Pray in Jesus' Name</h3>
              <p class="text-slate-700 leading-relaxed">Talk to God honestly. Always close in Jesus' name, our only way to the Father.</p>
            </div>
          </div>
        </div>

        <!-- 3. THE THREE MAIN BENEFITS SECTION -->
        <div class="max-w-3xl mx-auto space-y-16 mt-24">
          <div class="text-center space-y-3">
            <span class="inline-block bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">What Jesus Gives</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Three Main Benefits of Believing</h2>
          </div>

          <!-- Benefit 1: Salvation -->
          <div class="space-y-4">
            <img :src="salvationSoulImg" class="w-full h-auto rounded-2xl shadow-md" />
            <h3 class="text-xl font-bold text-red-900">1. Salvation of the Soul</h3>
            <p class="text-slate-700 leading-relaxed">Through the divine blood of Jesus, your sins are washed away. When you confess and believe, the wall of sin is broken down.</p>
            <p class="text-xs font-bold text-red-700">— John 3:16 · Romans 10:9</p>
          </div>

          <!-- Benefit 2: Baptism (RESTORED FULL CONTENT) -->
          <div class="space-y-4">
            <img :src="holySpiritGiftImg" class="w-full h-auto rounded-2xl shadow-md" />
            <h3 class="text-xl font-bold text-red-900">2. The Baptism of the Holy Spirit</h3>
            <p class="text-slate-700 leading-relaxed">
              Jesus promised not to leave us empty. The Holy Spirit comes to live inside you, walking with you through daily life — comforting your heart, counseling your decisions, and guiding you away from sin.
            </p>
            <div class="bg-red-50 p-6 rounded-2xl border-l-4 border-red-800">
              <p class="text-slate-900 font-bold mb-2">How to receive this gift:</p>
              <p class="text-slate-700 text-sm leading-relaxed">
                After you are saved, this gift does not come automatically — <strong>you must ask for it</strong>. Pray to Jesus and confess your sins with a sincere heart. Invite Him to fill your body, which is His temple. The Father is faithful to give the Spirit to those who ask!
              </p>
            </div>
            <p class="text-xs font-bold text-red-700">— Acts 2:4 · John 14:26 · Luke 11:13</p>
          </div>

          <!-- Benefit 3: Power (RESTORED MATURE CONTEXT) -->
          <div class="space-y-4">
            <img :src="holySpiritPowerImg" class="w-full h-auto rounded-2xl shadow-md" />
            <h3 class="text-xl font-bold text-red-900">3. The Power of the Holy Spirit 🔥</h3>
            <p class="text-slate-700 leading-relaxed">
              Power gifts like healing and deliverance truly exist, but <strong>not every believer receives them</strong>. They are typically for mature believers refined through prayer.
            </p>
            <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 italic text-sm text-slate-700">
              "If you are in an extreme trial, do not lose heart. Your suffering is the furnace where God forms your anointing as you cry out to Him."
            </div>
            <p class="text-xs font-bold text-red-700">— Acts 1:8 · Hebrews 13:8</p>
          </div>
        </div>

        <!-- 4. THE EXAMPLE OF JESUS & THE VITAL COMMAND -->
        <div class="max-w-3xl mx-auto space-y-10 mt-24">
          <div class="text-center space-y-3">
            <span class="inline-block bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">The Vital Command</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Even Jesus Was Baptized with the Spirit</h2>
          </div>

          <div class="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-50">
            <img :src="holySpiritBaptismImg" class="w-full h-full object-cover rounded-2xl shadow-md" />
            <div class="space-y-4">
              <h3 class="text-xl font-bold text-red-900">You Need This Covering</h3>
              <p class="text-slate-800 text-sm leading-relaxed">
                Jesus lived an ordinary life until He was thirty. But when the Spirit descended on Him, He was anointed with power. Without this, a believer walks outside the <strong>GPS of God</strong>, lacking the spiritual armor needed for the journey.
              </p>
              <div class="bg-red-50 p-4 rounded-xl border border-red-100 text-xs italic">
                "God anointed Jesus... with the Holy Spirit and power." — Acts 10:38
              </div>
            </div>
          </div>
        </div>

        <!-- 5. TONGUES & REFRESHING -->
        <section class="space-y-10 mt-24">
          <div class="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden shadow-md">
            <img :src="baptismBannerImg" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 flex items-end p-8">
              <h2 class="text-2xl sm:text-3xl font-extrabold text-white">The Comforter & The Heavenly Language</h2>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h4 class="font-bold text-slate-900 mb-2">Rest & Refreshing 🌊</h4>
              <p class="text-sm text-slate-600">Praying in tongues brings rest to the weary soul, lifts depression, and strengthens your spirit. (Isaiah 28:11-12)</p>
            </div>
            <div class="bg-red-800 p-6 rounded-2xl shadow-lg text-white">
              <h4 class="font-bold mb-2">Building Your Faith ★</h4>
              <p class="text-sm text-red-100">The unknown tongue is a private mystery between you and God, building you up in your most holy faith. (1 Cor 14:2-4)</p>
            </div>
          </div>
        </section>

        <!-- 6. FINAL STEPS -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 mb-20">
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center">
            <h3 class="font-bold text-slate-900 text-sm mb-2">Kingdom Work</h3>
            <p class="text-xs text-slate-600">Soul-winning and loving neighbors.</p>
          </div>
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center">
            <h3 class="font-bold text-slate-900 text-sm mb-2">The Extra Oil</h3>
            <p class="text-xs text-slate-600">Staying filled with the Spirit daily.</p>
          </div>
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center">
            <h3 class="font-bold text-slate-900 text-sm mb-2">Finishing Well</h3>
            <p class="text-xs text-slate-600">Faithful until the Bridegroom returns.</p>
          </div>
        </div>

      </div>
    </section>

    <!-- 7. FINAL HERO -->
    <section class="mb-0">
      <div class="relative w-full py-20 md:py-32 px-6 md:px-12 overflow-hidden bg-cover bg-[center_top] text-center" :style="{ backgroundImage: `url(${tenbride})` }">
        <div class="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px]"></div>
        <div class="relative z-10 max-w-4xl mx-auto space-y-6 text-white">
          <h1 class="text-4xl md:text-5xl font-extrabold">Keep Your Lamp Burning Bright</h1>
          <p class="text-lg md:text-2xl italic">"Welcome home, My faithful child."</p>
        </div>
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
