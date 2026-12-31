<template>
  <div class="w-full bg-white space-y-8 pb-12">

    <section>
      <!-- 1. FULL WIDTH HERO BANNER -->
      <div class="relative w-full py-20 md:py-32 px-6 md:px-12 overflow-hidden rounded-none md:rounded-3xl bg-cover bg-[center_top] text-center shadow-md" :style="{ backgroundImage: `url(${walkingJesusImg})` }">

        <!-- Darker overlay so white text stands out clearly over the photo -->
        <div class="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px]"></div>

        <!-- Content -->
        <div class="relative z-10 max-w-4xl mx-auto space-y-6">

          <!-- Small Tag -->
          <span class="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm md:text-base font-semibold tracking-wider uppercase border border-white/20">
            Growing in Your Faith
          </span>

          <!-- Main Title -->
          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-md">
            Your New Walk With Jesus
          </h1>

          <!-- Subtitle -->
          <p class="text-lg md:text-2xl text-slate-200 leading-relaxed max-w-3xl mx-auto drop-shadow">
            Now that you have accepted Jesus as your Lord and Savior, a wonderful new spiritual journey begins. Here is how to grow strong in your faith:
          </p>

        </div>
      </div>

      <!-- Spiritual Growth Cards Section -->
      <div class="grid grid-cols-1 mt-16 md:grid-cols-2 gap-6 w-full">

        <!-- Card 1: Read God's Word Daily -->
        <div class="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 md:gap-6">
          <div class="w-14 h-14 md:w-16 md:h-16 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div class="space-y-2">
            <h3 class="text-xl md:text-2xl font-bold text-slate-900">Read God's Word Daily</h3>
            <p class="text-base md:text-lg text-slate-800 leading-relaxed">
              Immerse yourself in the Holy Bible. If you are looking for where to start, the Gospel of John in the New Testament is especially easy to read and understand, revealing the deep love and heart of Jesus.
            </p>
          </div>
        </div>

        <!-- Card 2: Pray to the Father in Jesus' Name -->
        <div class="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 md:gap-6">
          <div class="w-14 h-14 md:w-16 md:h-16 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-red-700" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2c.5 0 1 .3 1.2.8l1.3 3.2c.3.8.5 1.7.5 2.5v3l2.5 4.5c.3.6.5 1.3.5 2V20a1 1 0 0 1-1 1h-3.2a1 1 0 0 1-.9-.6L12 18l-1.9 2.4a1 1 0 0 1-.9.6H6a1 1 0 0 1-1-1v-2c0-.7.2-1.4.5-2L8 11.5v-3c0-.8.2-1.7.5-2.5l1.3-3.2C10 2.3 10.5 2 11 2h1z"/>
            </svg>
          </div>
          <div class="space-y-2">
            <h3 class="text-xl md:text-2xl font-bold text-slate-900">Pray to the Father in Jesus' Name</h3>
            <p class="text-base md:text-lg text-slate-800 leading-relaxed">
              Talk to God the Father openly and honestly about everything. When you finish your prayers, always pray and close in Jesus' name, because He is our mediator and the only way to the Father.
            </p>
          </div>
        </div>

      </div>
    </section>


    <!-- ============================================= -->
    <!-- Three Gifts Jesus Gives to Every Believer     -->
    <!-- ============================================= -->
    <div class="max-w-3xl mx-auto space-y-10">

      <!-- Section Header -->
      <div class="text-center space-y-3">
        <span class="inline-block bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          What Jesus Gives Every Believer
        </span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
       Three Main Benefits of Believing in Jesus
        </h2>
        <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
          Salvation is only the beginning. When you confess your sins and receive Jesus as your
          Lord and Savior, God does not stop there — He gives you three precious gifts.
        </p>
      </div>

      <!-- Gift 1: Salvation of the Soul -->
      <div class="space-y-4">
        <img
          :src="salvationSoulImg"
          alt="Salvation of the Soul — the cross bridges the gap between humanity and God"
          class="w-full h-auto object-contain rounded-2xl shadow-md"
        />
        <h3 class="text-xl font-bold text-red-900">1. Salvation of the Soul</h3>
        <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
          Through the divine blood of Jesus, your sins are washed away and your soul is saved.
          When you confess your sins and believe in your heart, the wall of sin between you and
          the Father is broken down. Jesus died on the cross as a sacrifice for your sins and
          rose again in 3 days, proving His victory over death — and eternal life becomes possible.
        </p>
        <p class="text-xs font-bold text-red-700">— John 3:16 · Romans 10:9</p>
      </div>

      <!-- Gift 2: Baptism of the Holy Spirit -->
      <div class="space-y-4">
        <img
          :src="holySpiritGiftImg"
          alt="The Gift of the Holy Spirit — the dove descending"
          class="w-full h-auto object-contain rounded-2xl shadow-md"
        />
        <h3 class="text-xl font-bold text-red-900">2. The Baptism of the Holy Spirit</h3>
        <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
          Jesus promised not to leave us empty. Before ascending to heaven, He told His disciples
          to wait for the Promise of the Father (Acts 1:4). The Holy Spirit comes to live inside
          you, walking with you through daily life — comforting your heart, counseling your
          decisions, and guiding you away from sin into righteousness.
        </p>
        <p class="text-xs font-bold text-red-700">— Acts 2:4 · John 14:26</p>
      </div>

      <!-- Gift 3: The Power of the Holy Spirit -->
      <div class="space-y-4">
        <img
          :src="holySpiritPowerImg"
          alt="The Power of the Holy Spirit — fire from heaven"
          class="w-full h-auto object-contain rounded-2xl shadow-md"
        />

        <h3 class="text-xl font-bold text-red-900">3. The Power of the Holy Spirit 🔥</h3>

        <div class="text-slate-700 leading-relaxed text-sm sm:text-base space-y-4">
          <p>
            Jesus said, <em>"You will receive power when the Holy Spirit comes on you"</em> (Acts 1:8).
          </p>

          <p>
            Have you ever wondered why some believers can <strong>heal the sick, cast out demons,
            and prophesy</strong>? Are they faking it? Look at the world today — many Christians are
            still sick, and some are still bound by demons. But the Father loves His children and
            <strong>wants to deliver them</strong>.
          </p>

          <p>
            This has always been the heart of God. When Moses was raised up, God used him to
            deliver His people from the painful hardship of slavery in Egypt. When Jesus walked
            on this earth, He went about delivering people from sickness and setting the
            demon-oppressed free. <strong>This is how the Father takes care of His children.</strong>
          </p>

          <p>
            Today, the risen Jesus is still the same. He works through chosen men and women of God,
            anointed with the <strong>Holy Spirit fire</strong>, so that the world may witness that
            <strong>Jesus is alive today</strong> — the same yesterday, today, and forever.
          </p>
        </div>

        <p class="text-xs font-bold text-red-700">— Acts 1:8 · Hebrews 13:8 · Mark 16:17-18</p>
      </div>

    </div>


    <!-- Holy Spirit Baptism: Image + Text -->
    <div class="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm">

      <!-- Left Side: Image -->
      <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md">
        <img
          :src="holySpiritBaptismImg"
          alt="Baptism of the Holy Spirit"
          class="w-full h-full object-cover"
        />
      </div>

      <!-- Right Side: Text Content -->
      <div class="space-y-6">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold flex-shrink-0">
            +
          </div>
          <h3 class="text-2xl md:text-3xl font-bold text-red-900">
            You Need the Baptism of the Holy Spirit
          </h3>
        </div>

        <p class="text-base md:text-lg text-slate-800 leading-relaxed">
          Walk this spiritual path, you will face many temptations and trials from the world and sin. In our own human weakness, overcoming temptation is impossible. That is why receiving the <strong>baptism of the Holy Spirit</strong> is not just a nice experience—it is a vital command from Jesus.
        </p>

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
          :src="baptismBannerImg"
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

        <!-- Acts 2:4 Scripture Card -->
        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-sm sm:text-base">
            "All of them were filled with the Holy Spirit and began to speak in other tongues as the Spirit enabled them."
          </p>
          <p class="text-red-700 font-bold text-sm">— Acts 2:4</p>
        </div>

        <!-- Invitation Teaching -->
        <p>
          The Holy Spirit does not force His way in — <strong>you must recognize Him and invite Him to live inside your body</strong>, for your body is the temple of the Holy Spirit (1 Corinthians 6:19).
        </p>

        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 text-sm sm:text-base">
            Just as unconfessed sin unknowingly opens the door to darkness inside the body, the Holy Spirit must be <strong>recognized and invited</strong> — welcomed to dwell within you.
          </p>
          <p class="text-red-700 font-bold text-sm">— 1 Corinthians 6:19 · Ephesians 5:18</p>
        </div>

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

      <!-- ============================================= -->
      <!-- Two Types of Speaking in Tongues              -->
      <!-- ============================================= -->
      <div class="pt-4 space-y-4">
        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight text-center">
          Two Types of Speaking in Tongues
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Type 1: KNOWN Language -->
          <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-1 text-sm">1. Known Language 🌍</h4>
            <p class="text-xs text-slate-600">
              Real, known earthly languages from other countries — like Parthian, Mede, Egyptian, or Arabic — spoken publicly without ever having studied them. At Pentecost, visitors from many nations were amazed because <strong class="text-slate-800">each one heard the gospel in his own native language</strong> and understood it naturally (Acts 2:5–11). "Tongues are a sign not for believers but for unbelievers." (1 Cor 14:22)
            </p>
          </div>

          <!-- Type 2: UNKNOWN Language — EMPHASIZED -->
          <div class="bg-red-700 p-5 rounded-xl shadow-md">
            <h4 class="font-bold text-white mb-1 text-sm">2. Unknown Language ★</h4>
            <p class="text-xs text-red-100">
              Unknown tongues — spoken not to men, but to God. No one understands this language; it is a heavenly prayer language between you and the Holy Spirit. This is the prayer language that <strong class="text-white">builds up your faith</strong> and strengthens your spirit. (1 Cor 14:2, 1 Cor 14:4, Jude 1:20)
            </p>
          </div>
        </div>

        <!-- 1 Cor 14:2 Scripture Card -->
        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-sm sm:text-base">
            "For anyone who speaks in a tongue does not speak to men but to God, since no one understands him; he utters mysteries in the Spirit."
          </p>
          <p class="text-red-700 font-bold text-sm">— 1 Corinthians 14:2</p>
        </div>

        <!-- 1 Cor 14:4 / Jude 1:20 Scripture Card -->
        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-sm sm:text-base">
            "The one who speaks in a tongue builds up himself... But you, beloved, building yourselves up in your most holy faith and praying in the Holy Spirit."
          </p>
          <p class="text-red-700 font-bold text-sm">— 1 Corinthians 14:4 · Jude 1:20</p>
        </div>
      </div>

      <!-- ============================================= -->
      <!-- Benefit: Refreshing Your Soul                 -->
      <!-- ============================================= -->
      <div class="pt-4 space-y-5">

        <!-- Heading (centered) -->
        <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight text-center">
          The Benefit: Refreshing for Your Soul 🌊
        </h3>

        <!-- Body Text -->
        <div class="text-slate-700 leading-relaxed space-y-4 text-sm sm:text-base">
          <p>
            Praying in tongues is not only for building up your faith — it brings
            <strong class="text-slate-900">rest and refreshment</strong> to your weary soul.
            When you pray in the Spirit, the burden lifts, your heart finds peace,
            and your spirit is renewed.
          </p>
          <p>
            Are you carrying depression that seems like you can never get out of it?
            Did you lose a family member — or even a beloved pet?
            Is there anything so desperate that you feel completely alone?
          </p>
          <p class="font-bold text-slate-900 bg-red-50 border-l-4 border-red-600 pl-4 py-3 rounded-r-lg">
            Start praying in tongues regularly, and you will feel much better, refreshed —
            and even your immune system will become stronger than before.
          </p>
          <p>
            That is why the baptism of the Holy Spirit, with speaking in tongues, is so important —
            it is God's resting place for the weary soul: peace for your mind,
            renewal for your spirit, and health for your body.
          </p>
        </div>

        <!-- Isaiah 28:11-12 Scripture Card -->
        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-sm sm:text-base">
            "Very well then, with foreign lips and strange tongues God will speak to this people...
            'This is the resting place, let the weary rest; this is the place of repose.'"
          </p>
          <p class="text-red-700 font-bold text-sm">— Isaiah 28:11–12</p>
        </div>

        <!-- Romans 8:26 Scripture Card -->
        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-sm sm:text-base">
            "The Spirit helps us in our weakness. We do not know what we ought to pray for,
            but the Spirit himself intercedes for us through wordless groans."
          </p>
          <p class="text-red-700 font-bold text-sm">— Romans 8:26</p>
        </div>

      </div>

    </section>

    <!-- Section 7: Spiritual Growth & Kingdom Work -->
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
      <!-- FULL WIDTH HERO BANNER: Bridegroom -->
      <div class="relative w-full py-20 md:py-32 px-6 md:px-12 overflow-hidden rounded-none md:rounded-3xl bg-cover bg-[center_top] text-center shadow-md" :style="{ backgroundImage: `url(${tenbride})` }">

        <!-- Darker overlay -->
        <div class="absolute inset-0 bg-slate-900/75 backdrop-blur-[2px]"></div>

        <!-- Content -->
        <div class="relative z-10 max-w-4xl mx-auto space-y-6">

          <!-- Small Tag -->
          <span class="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-sm md:text-base font-semibold tracking-wider uppercase border border-white/20">
            The Bridegroom is Coming
          </span>

          <!-- Main Title -->
          <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
            Keep Your Lamp Burning Bright
          </h1>

          <!-- Subtitle -->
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

<script setup lang="ts">
// Hero banners
import walkingJesusImg from '@/assets/images/walking-with-jesus.png'
import tenbride from '@/assets/images/10-bride-in-bible.png'

// Three Gifts section
import salvationSoulImg from '@/assets/images/Salvation of the Soul.png'
import holySpiritGiftImg from '@/assets/images/baptism of the holy sprit.png'
import holySpiritPowerImg from '@/assets/images/empowerment of holy spirit.png'

// Holy Spirit sections
import holySpiritBaptismImg from '@/assets/images/holy-sprit-baptism-require.png'
import baptismBannerImg from '@/assets/images/baptism-of-holy-sprit.png'
</script>

<style scoped>
</style>
