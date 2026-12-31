<script setup lang="ts">
import SalvationSteps from './SalvationSteps.vue'


const divinityPoints = [
  {
    title: "The Word Made Flesh",
    reference: "John 1:1, 14",
    verses: [
      "In the beginning was the Word, and the Word was with God, and the Word was God.",
      "And the Word was made flesh, and dwelt among us..."
    ],
    explanation: "John's Gospel begins by declaring that Jesus (the Word) existed from the beginning and <strong>is God</strong>. He did not just come from God; He is God who took on a human body to live among us."
  },
  {
    title: "He Forgave Sins",
    reference: "Mark 2:5",
    verses: ["When Jesus saw their faith, he said unto the sick of the palsy, Son, thy sins be forgiven thee."],
    explanation: "The religious leaders were shocked because they knew that <strong>only God can forgive sins</strong>. By forgiving this man, Jesus was showing His divine identity and authority."
  },
  {
    title: "The Great I AM",
    reference: "John 8:58",
    verses: ["Jesus said unto them, Verily, verily, I say unto you, Before Abraham was, I am."],
    explanation: "Jesus used the sacred name of God—<strong>'I AM'</strong>—which God revealed to Moses at the burning bush. He was claiming to be the eternal God who has always existed."
  }
]
</script>

<template>
  <div class="min-h-screen bg-white text-slate-800 py-0 sm:py-10 px-0 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-12">

      <!-- Top Large Landscape Hero Image -->
      <div class="relative w-full h-72 sm:h-96 sm:rounded-3xl overflow-hidden shadow-none sm:shadow-lg border-0">
        <img
          src="/src/assets/images/jesus-with-cross.png"
          alt="Why Jesus Only Landscape Hero"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent flex items-end p-6 sm:p-10">
          <div class="text-white">
            <span class="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              The Way, The Truth, The Life
            </span>
            <h2 class="text-2xl sm:text-4xl font-extrabold mt-2 tracking-tight">
              Jesus Only Saves: The Absolute Truth of Salvation
            </h2>
          </div>
        </div>
      </div>

      <!-- Header Section -->
      <header class="text-center bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <span class="inline-block bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
          Jesus Christ Alone
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Why Jesus Only? The Only Way to Salvation
        </h1>
        <p class="text-lg text-slate-600 italic max-w-2xl mx-auto">
          "Hallelujah! Jesus Christ, God Himself, came to earth so that whoever believes in Him has eternal life."
        </p>
        <div class="mt-6 p-4 bg-red-50 border-l-4 border-red-600 text-red-900 text-left rounded-r-lg max-w-2xl mx-auto text-sm">
          <strong>Core Truth:</strong> Salvation is found in no one else.
          <span class="text-red-700 font-bold block mt-1">NO Mary, NO saints, NO Islam, NO Hinduism. Only a direct connection in Jesus Christ's name!</span>
        </div>
      </header>

      <!-- ===== SECTION: The Reality of the Soul ===== -->
      <section class="py-16 px-4 bg-gradient-to-b from-white to-slate-50 sm:rounded-2xl">
        <div class="max-w-6xl mx-auto">

          <!-- Section Heading -->
          <div class="text-center mb-10">
            <p class="text-red-600 font-semibold tracking-wide uppercase text-sm mb-2">💡 The Reality of the Soul</p>
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900">
              Have You Ever Realized Your Body Has a Soul?
            </h2>
          </div>

          <!-- Intro Paragraph + Image 1 (side by side) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
            <div class="text-slate-700 leading-relaxed space-y-4">
              <p>
                Do you ever hear about someone on a hospital bed realizing their soul is hovering above the room,
                looking down, and then coming back into their body? That experience reveals a deep reality:
                <strong>our physical body houses a living soul!</strong>
              </p>
              <p>
                So when people die, where does the soul go? Who created us? Is there a judgment after death?
                Who is controlling things after we die?
              </p>
            </div>
            <img
              src="/src/assets/images/hovering-around-soul.png"
              alt="The soul is separate from the body"
              class="w-full h-auto rounded-xl shadow-md object-contain"
            />
          </div>

          <!-- Scripture Quote -->
          <blockquote class="border-l-4 border-red-600 pl-4 py-3 italic text-slate-800 bg-red-50/50 rounded-r-lg mb-10 max-w-3xl mx-auto">
            <p class="mb-2">"The Bible says that God is our Creator, and after death, we will face judgment."</p>
            <footer class="text-sm font-semibold text-red-700 not-italic">— Hebrews 9:27</footer>
          </blockquote>

          <!-- Heaven's Protocol Analogy + Image (side by side) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div class="text-slate-700 leading-relaxed">
              <p>
                Think about it this way: If you want to go into someone's house, is it fair that they don't accept
                a complete stranger? In heaven, the Father has a <strong>holy protocol</strong> to follow if we want
                to be His children and enter His home when we die. He obviously will not accept anyone who didn't
                meet His requirement. <strong>We must have fellowship and truly get to know Jesus!</strong>
              </p>
            </div>
            <img
              src="/src/assets/images/which-denomiation-is-matter-father.png"
              alt="Entering heaven requires knowing Jesus"
              class="w-full h-auto rounded-xl shadow-md object-contain"
            />
          </div>

        </div>
      </section>
      <!-- ===== SECTION END: The Reality of the Soul ===== -->

      <!-- ===== SECTION: The Heavenly Court ===== -->
      <section class="py-16 px-4 bg-gradient-to-b from-white to-slate-50 sm:rounded-2xl">
        <div class="max-w-6xl mx-auto">

          <!-- Section Heading -->
          <div class="text-center mb-10">
            <p class="text-red-600 font-semibold tracking-wide uppercase text-sm mb-2">⚖️ The Heavenly Court</p>
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900">
              Is Your Name in the Book of Life?
            </h2>
          </div>

          <!-- Image + Quote (side by side) -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
            <img
              src="/src/assets/images/judgment-after-death.png"
              alt="The Book of Life and the heavenly court"
              class="w-full h-auto rounded-xl shadow-md object-contain"
            />

            <blockquote class="border-l-4 border-red-600 pl-4 py-3 italic text-slate-800 bg-red-50/50 rounded-r-lg">
              <p>
                "Is your name written in the Book of Life? If you stood before the heavenly court of the Father
                today, who would save your soul from hell? Buddha? Mary? Muhammad? Did any of them pay the price
                for your soul? No — believing whatever you <em>feel</em> like, or simply following a tradition,
                is not the right answer. You have to find out what is the truth to save your soul for eternity.
                Only divine blood could pay that price, and that blood was shed by Jesus Christ alone."
              </p>
            </blockquote>
          </div>

          <!-- Supporting Verse -->
          <p class="text-center text-red-700 font-semibold">
            "I am the way, the truth, and the life. No one comes to the Father except through me."
            — John 14:6
          </p>

        </div>
      </section>
      <!-- ===== SECTION END: The Heavenly Court ===== -->


<!-- Section 5: Eternal Choice (Heaven, Hell, and Judgment) -->
<section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0 space-y-8">
  <div class="flex items-center gap-3">
    <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">5</span>
    <h2 class="text-2xl font-bold text-slate-900">Your Eternal Choice: Heaven, Hell, and Judgment</h2>
  </div>

  <div class="space-y-4 text-slate-700 leading-relaxed">
    <p>
      Because physical death is a doorway to eternity followed by judgment, we must be ready.
    </p>

    <div class="bg-slate-900 text-white rounded-xl p-6 text-center shadow-sm">
      <p class="text-base sm:text-lg font-serif italic mb-2 text-red-200">
        "It is appointed for men to die once, but after this the judgment."
      </p>
      <span class="text-xs font-bold tracking-widest text-red-400 uppercase">— Hebrews 9:27</span>
    </div>
  </div>

  <!-- Card + Image together in ONE column each -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

    <!-- LEFT: Hell card + Hell image -->
    <div class="flex flex-col gap-4">
      <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex-1">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xl">⚠️</span>
          <h3 class="font-bold text-slate-900 uppercase tracking-wide text-sm">Without Christ (Judgment)</h3>
        </div>
        <p class="text-red-600 font-bold text-xs mb-4 uppercase tracking-wider">Eternal Separation</p>

        <div class="space-y-3 text-slate-700 text-sm">
          <blockquote class="border-l-2 border-red-500 pl-3 py-1 italic">
            "And these will go away into everlasting punishment, but the righteous into eternal life."
            <span class="block not-italic font-bold text-slate-900 mt-1">— Matthew 25:46</span>
          </blockquote>
          <blockquote class="border-l-2 border-red-500 pl-3 py-1 italic">
            "And anyone not found written in the Book of Life was cast into the lake of fire."
            <span class="block not-italic font-bold text-slate-900 mt-1">— Revelation 20:15</span>
          </blockquote>
        </div>
      </div>

      <img
        src="/src/assets/images/hell.png"
        alt="Hell — eternal separation"
        class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video"
      />
    </div>

    <!-- RIGHT: Heaven card + Heaven image -->
    <div class="flex flex-col gap-4">
      <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex-1">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xl">✨</span>
          <h3 class="font-bold text-slate-900 uppercase tracking-wide text-sm">In Jesus Christ (Heaven)</h3>
        </div>
        <p class="text-emerald-600 font-bold text-xs mb-4 uppercase tracking-wider">Eternal Life with God</p>

        <div class="space-y-3 text-slate-700 text-sm">
          <blockquote class="border-l-2 border-emerald-500 pl-3 py-1 italic">
            "In My Father's house are many mansions... I go to prepare a place for you..."
            <span class="block not-italic font-bold text-slate-900 mt-1">— John 14:2-3</span>
          </blockquote>
          <blockquote class="border-l-2 border-emerald-500 pl-3 py-1 italic">
            "And God will wipe away every tear from their eyes; there shall be no more death..."
            <span class="block not-italic font-bold text-slate-900 mt-1">— Revelation 21:4</span>
          </blockquote>
        </div>
      </div>

      <img
        src="/src/assets/images/heaven.png"
        alt="Heaven — eternal life with God"
        class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video"
      />
    </div>

  </div>

  <!-- "Only Way" callout unchanged -->
  <div class="relative space-y-6 bg-white text-center">
    <span class="inline-block bg-red-700 text-white text-xs sm:text-sm font-black uppercase tracking-widest px-5 py-2 rounded-full shadow-lg">
      The Only Way to Salvation
    </span>

    <h3 class="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
      Salvation Is Found in Jesus Christ Alone
    </h3>

    <p class="text-slate-800 text-base sm:text-xl font-bold leading-relaxed max-w-2xl mx-auto">
      Not in Mary, not in the saints,<br class="hidden sm:block" />
      not in Islam, Hinduism, or Buddhism —
    </p>
    <p class="text-slate-700 text-base sm:text-xl font-extrabold leading-relaxed max-w-2xl mx-auto">
      You can be saved only through the name of <span class="text-red-700 underline decoration-4 underline-offset-4">Jesus Christ</span>.
    </p>

    <div class="max-w-2xl mx-auto bg-red-50 rounded-2xl p-6 sm:p-8 shadow-xl">
      <p class="text-slate-900 text-base sm:text-xl italic font-medium leading-relaxed">
        "Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved."
      </p>
      <p class="text-red-600 font-black text-base sm:text-lg mt-3 tracking-wide">
        — Acts 4:12
      </p>
    </div>

    <p class="text-red-700 text-lg sm:text-2xl font-black pt-2 tracking-wide">
      Trust in Jesus Christ alone — today! ✝️
    </p>
  </div>
</section>





      <!-- Section 1: Why Did Jesus Have to Come? -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">1</span>
          Why Did Jesus Have to Come to This Earth?
        </h2>
        <div class="space-y-6 text-slate-700 leading-relaxed">
          <p>
            To understand why Jesus laid aside His heavenly glory, we must return to the Garden of Eden. God created Adam and Eve in His image for unbroken fellowship. But they chose to disobey and rebel. <strong>That was the first sin.</strong> The moment they sinned, an impassable wall was built between a holy God and sinful humanity.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-2">Sin Passed Down Through Generations</h3>
              <ul class="list-disc list-inside space-y-2 text-sm">
                <li>Original sin was transmitted through the bloodline of every subsequent generation.</li>
                <li>Even a newborn baby is born with a sin nature inherited from Adam—you don't need to teach a child to lie or rebel.</li>
                <li>Every person is born bearing guilt before a holy Creator, spiritually separated from God.</li>
              </ul>
            </div>
            <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-2">Why God Demands Blood Sacrifice</h3>
              <p class="text-sm mb-2">God is absolute holiness and purity. His justice demands judgment ("life for life"):</p>
              <ul class="list-disc list-inside space-y-1 text-sm">
                <li>Sin brings death, and forgiveness requires the shedding of blood.</li>
                <li>Old Testament animal sacrifices (like lambs and temple offerings) were temporary shadows pointing to Christ.</li>
                <li>No human prophet could fix a broken bloodline or pay an eternal debt. The Son of God Himself had to shed His own blood.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- The Blood: God's Way of Forgiveness -->
      <section class="bg-white sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 space-y-8">

        <div class="text-center max-w-3xl mx-auto">
          <span class="inline-block bg-red-100 text-red-800 text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            From Genesis to the Cross
          </span>
          <div class="flex items-center justify-center gap-3">
            <div class="w-12 h-12 rounded-full bg-red-700 flex items-center justify-center flex-shrink-0 shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.5c-4.2 4.8-7.5 8.6-7.5 12.3A7.5 7.5 0 0 0 12 22.3a7.5 7.5 0 0 0 7.5-7.5c0-3.7-3.3-7.5-7.5-12.3z"/>
              </svg>
            </div>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              The Blood: <span class="text-red-700">God's Way of Forgiveness</span>
            </h2>
          </div>
          <p class="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed">
            From the very beginning, sin required blood. Every blood sacrifice in the Old Testament was a foreshadowing — pointing forward to the one perfect sacrifice: the blood of Jesus Christ.
          </p>
        </div>

        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-base sm:text-lg">
            "For the life of a creature is in the blood, and I have given it to you to make atonement for yourselves on the altar; it is the blood that makes atonement for one's life."
          </p>
          <p class="text-red-700 font-bold text-base">— Leviticus 17:11</p>
        </div>

        <!-- 1. Adam and Eve -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-100">
          <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md bg-red-50 flex items-center justify-center">
            <img src="/src/assets/images/adam-eve-sacrifice.png" alt="Adam and Eve Sacrifice" class="w-full h-full object-cover object-center rounded-2xl" />
       
          </div>
          <div class="space-y-4">
             <span class="inline-block bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
    Genesis 3:21
  </span>
            <div class="flex items-center gap-3">   
              
              <div class="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
              <h3 class="text-2xl md:text-3xl font-bold text-red-900">The First Blood Sacrifice — Adam and Eve</h3>
            </div>
            <p class="text-lg md:text-xl text-slate-800 leading-relaxed">
              When Adam and Eve sinned, they tried to cover themselves with fig leaves — but human effort cannot cover sin. God Himself killed an animal and clothed them with its skin. The first death in history was a blood sacrifice, made by God, to cover man's shame.
            </p>
          </div>
        </div>

        <!-- 2. Cain and Abel -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-100">
          <div class="space-y-4 order-2 md:order-1"> <span class="inline-block bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Genesis 4:3-5
            </span>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
              <h3 class="text-2xl md:text-3xl font-bold text-red-900">Cain and Abel — Only Blood Was Accepted</h3>
            </div>
            <p class="text-lg md:text-xl text-slate-800 leading-relaxed">
              Both brothers brought offerings, but only Abel's blood sacrifice was accepted by God — Cain's offering of grain was rejected. Without the shedding of blood, there is no forgiveness of sin. "By faith Abel brought a better offering... and by faith he still speaks." (Hebrews 11:4)
            </p>
          </div>
          <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md bg-red-50 flex items-center justify-center order-1 md:order-2">
            <img src="/src/assets/images/cain-abel-sacrifice.png" alt="Cain and Abel Sacrifice" class="w-full h-full object-cover object-center rounded-2xl" />
           
          </div>
        </div>

        <!-- 3. Abraham and Isaac -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-100">
          <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md bg-red-50 flex items-center justify-center">
            <img src="/src/assets/images/abraham-isaac-sacrifice.png" alt="Abraham and Isaac Sacrifice" class="w-full h-full object-cover object-center rounded-2xl" />
           
          </div>
          <div class="space-y-4"> <span class="inline bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Genesis 22:13
            </span>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
              <h3 class="text-2xl md:text-3xl font-bold text-red-900">Abraham and Isaac — A Foreshadowing of Jesus</h3>
            </div>
            <p class="text-lg md:text-xl text-slate-800 leading-relaxed">
              When God tested Abraham's faith by asking him to sacrifice his beloved son Isaac, Abraham obeyed — but at the last moment, God stopped him and <strong>provided a ram as a substitute sacrifice</strong>. This was a powerful foreshadowing: one day, God the Father would offer His own beloved Son, and there would be no substitute — Jesus Himself would be the Lamb.
            </p>
          </div>
        </div>

        <!-- 4. Passover -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-100">
          <div class="space-y-4 order-2 md:order-1"><span class="inline-block bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Exodus 12:13
            </span>
            <div class="flex items-center gap-3"> 
              <div class="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold flex-shrink-0">4</div>
              <h3 class="text-2xl md:text-3xl font-bold text-red-900">The Passover — The Blood on the Doorpost</h3>
            </div>
            <p class="text-lg md:text-xl text-slate-800 leading-relaxed">
              In Egypt, God commanded each family to kill a spotless lamb and put its blood on the doorposts of their house. <strong>"When I see the blood, I will pass over you"</strong> — and the firstborn son inside was protected from death. Only the blood of the lamb could save them. This points directly to Jesus, the Lamb of God, whose blood protects us from eternal death.
            </p>
          </div>
          <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md bg-red-50 flex items-center justify-center order-1 md:order-2">
            <img src="/src/assets/images/passover-sacrifice.png" alt="Passover Sacrifice" class="w-full h-full object-cover object-center rounded-2xl" />
           
          </div>
        </div>

        <!-- 5. Old Testament System -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-100">
          <div class="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md bg-red-50 flex items-center justify-center">
            <img src="/src/assets/images/old-testament-sacrifice.png" alt="Old Testament Sacrificial System" class="w-full h-full object-cover object-center rounded-2xl" />
            
          </div>
          <div class="space-y-4"><span class="inline-block bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Hebrews 10:1, 10:4
            </span>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold flex-shrink-0">5</div>
              <h3 class="text-2xl md:text-3xl font-bold text-red-900">The Old Testament Sacrificial System</h3>
            </div>
            <p class="text-lg md:text-xl text-slate-800 leading-relaxed">
              Throughout the Old Testament, God commanded the sacrifice of animals — bulls, sheep, goats, and doves — year after year, again and again, for the atonement of sin. But these animal sacrifices could never truly take away sin; they were only a shadow of the reality to come. Every animal killed on the altar was a reminder: <strong>a perfect sacrifice was still coming.</strong>
            </p>
          </div>
        </div>

        <!-- Jesus: The Fulfillment -->
        <div class="bg-red-700 p-6 sm:p-8 rounded-2xl shadow-md space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-white flex items-center justify-center text-red-700 font-bold flex-shrink-0">✝</div>
            <h3 class="font-bold text-white text-2xl sm:text-3xl">Jesus — The Perfect Sacrifice, Once for All</h3>
          </div>
          <p class="text-red-100 text-base sm:text-lg leading-relaxed">
            This is why Jesus came. His blood is the <strong class="text-white">significant and meaningful sacrifice that connects all the way from the Old Testament to today</strong> — the Creator Himself accepting the perfect sin offering. No more animal sacrifices. No more repeated offerings. The blood of Jesus is the only sacrifice that is perfect, complete, and final.
          </p>
          <p class="text-red-100 text-base sm:text-lg leading-relaxed">
            Believing in Jesus <strong class="text-white">cannot be replaced with any other god or any other way</strong> — because only His blood is the perfect sacrifice that brings the only connection to the Father and sanctifies our souls.
          </p>
        </div>

        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-base sm:text-lg">
            "But he was pierced for our transgressions, he was crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed."
          </p>
          <p class="text-red-700 font-bold text-base">— Isaiah 53:5</p>
        </div>

        <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
          <p class="text-slate-800 italic text-base sm:text-lg">
            "I am the way and the truth and the life. No one comes to the Father except through me... Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved."
          </p>
          <p class="text-red-700 font-bold text-base">— John 14:6 · Acts 4:12</p>
        </div>

        <p class="text-red-700 text-lg sm:text-xl font-black text-center tracking-wide">
          The blood of lambs covered sin for a moment — the blood of Jesus washes away sin forever! 🩸✝️
        </p>

      </section>

      <!-- Section 2: Jesus Is the Son of God -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm shrink-0">2</span>
          Jesus Is the Son of God, Not Just a Prophet
        </h2>

        <p class="text-slate-700 mb-6 text-base leading-relaxed">
          Because human blood is tainted by Adam's sin, no ordinary man or prophet could pay for another's sins. This is why Jesus came through a miraculous <strong>Virgin Birth</strong> (Matthew 1:20):
        </p>

        <div class="bg-red-50 p-5 rounded-xl border border-red-100 mb-8 space-y-2 text-sm text-slate-800">
          <p>✨ <strong>Divine Blood:</strong> Because His Father was God, His blood was pure, sinless, and divine. Because His mother was human, He could represent us in the flesh.</p>
          <p>✨ <strong>No Human Intercessors:</strong> <em>"For there is one God, and one mediator between God and men, the man Christ Jesus" (1 Timothy 2:5).</em> The Bible does not instruct believers to pray to deceased saints or Mary. Jesus alone is our living intercessor!</p>
        </div>

        <div class="space-y-6">
          <div
            v-for="(point, index) in divinityPoints"
            :key="index"
            class="bg-slate-50 p-6 rounded-xl border border-slate-200"
          >
            <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
              <h3 class="font-bold text-slate-900 text-lg">
                {{ index + 1 }}. {{ point.title }}
              </h3>
              <span class="text-sm font-bold text-red-700 bg-red-100 px-3 py-1 rounded-full w-fit">
                {{ point.reference }}
              </span>
            </div>

            <div class="italic text-slate-800 mb-4 border-l-4 border-red-500 pl-4 py-1 space-y-2">
              <p v-for="(v, i) in point.verses" :key="i">"{{ v }}"</p>
            </div>

            <p class="text-sm text-slate-700 leading-relaxed">
              <span class="font-bold text-slate-900 uppercase text-xs tracking-wider block mb-1">Explanation</span>
              <span v-html="point.explanation"></span>
            </p>
          </div>
        </div>
      </section>

      <!-- ============================================= -->
<!-- Why Do We Have to Believe in Jesus?           -->
<!-- ============================================= -->
<div class="max-w-3xl mx-auto space-y-8">

  <!-- Section Header -->
  <div class="text-center space-y-3">
    <span class="inline-block bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
      The Reason for Our Faith
    </span>
    <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
      Why Do We Have to Believe in Jesus?
    </h2>
    <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
      Believing in Jesus is not just a religion — it is the only way to be forgiven,
      restored to God, and receive eternal life.
    </p>
  </div>

  <!-- Reason 1 -->
  <div class="space-y-2">
    <h3 class="text-xl font-bold text-red-900">1. Because Sin Separates Us from God</h3>
    <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
      All of us have sinned (Romans 3:23). Sin builds a wall between us and our holy God,
      and no matter how good we try to be, we cannot cross that wall by our own effort
      or good works.
    </p>
    <p class="text-xs font-bold text-red-700">— Romans 3:23</p>
  </div>

  <!-- Reason 2 -->
  <div class="space-y-2">
    <h3 class="text-xl font-bold text-red-900">2. Because Jesus Is the Only Way Back to the Father</h3>
    <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
      Jesus said, <em>"I am the way and the truth and the life. No one comes to the Father
      except through me."</em> He is not one of many ways — He is the only bridge across
      the wall of sin. That is why He died on the cross: to pay the price of our sin with
      His own blood, so we could be reconciled to God.
    </p>
    <p class="text-xs font-bold text-red-700">— John 14:6</p>
  </div>

  <!-- Reason 3 -->
  <div class="space-y-2">
    <h3 class="text-xl font-bold text-red-900">3. Because Everyone Will Die and Face Judgment</h3>
    <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
      <em>"Just as people are destined to die once, and after that to face judgment."</em>
      Life on this earth is short. After death comes eternity — and our choice in this life
      decides where we spend it. Believing in Jesus is not just for this life; it decides
      our eternal destiny.
    </p>
    <p class="text-xs font-bold text-red-700">— Hebrews 9:27</p>
  </div>

  <!-- Reason 4 -->
  <div class="space-y-2">
    <h3 class="text-xl font-bold text-red-900">4. Because God Loves You and Does Not Want You to Perish</h3>
    <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
      <em>"For God so loved the world that he gave his one and only Son, that whoever
      believes in him shall not perish but have eternal life."</em> Believing in Jesus is
      not a rule to follow — it is God's invitation of love. He gave His Son so that you
      could be saved, forgiven, and adopted as His child.
    </p>
    <p class="text-xs font-bold text-red-700">— John 3:16</p>
  </div>

  <!-- Reason 5 -->
  <div class="space-y-2">
    <h3 class="text-xl font-bold text-red-900">5. Because Only Jesus Conquered Death</h3>
    <p class="text-slate-700 leading-relaxed text-sm sm:text-base">
      Every religious teacher in history died and stayed in the grave. Only Jesus rose
      again on the third day, proving He has power over death itself. When you believe
      in Him, His victory becomes your victory — and eternal life becomes possible.
    </p>
    <p class="text-xs font-bold text-red-700">— Acts 4:12 · 1 Corinthians 15:20</p>
  </div>

  <!-- Summary Card -->
  <div class="bg-red-50 p-6 rounded-2xl border border-red-100 space-y-2">
    <p class="text-slate-800 text-sm sm:text-base">
      <strong>In short:</strong> We believe in Jesus because He is the only way to be forgiven,
      the only bridge to the Father, and the only one who conquered death — and because the
      Father loves us and wants us to live with Him forever.
    </p>
    <p class="text-red-700 font-bold text-sm">— John 14:6 · John 3:16 · Romans 3:23 · Hebrews 9:27</p>
  </div>

</div>


      

     

      <!-- Salvation Steps Component -->
      <section>
        <SalvationSteps />
      </section>

   

    </div>
  </div>
</template>

<style scoped>
.transition-hover {
  transition: all 0.3s ease;
}
</style>
