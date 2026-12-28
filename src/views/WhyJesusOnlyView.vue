<script setup lang="ts">
import { ref } from 'vue'
import SalvationSteps from './SalvationSteps.vue'
import WalkingWithJesus from './WalkingWithJesus.vue'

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

      <!-- Section: The Soul, Heaven's Protocol, and Where the Soul Goes -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">💡</span>
          Have You Ever Realized Your Body Has a Soul?
        </h2>
        <div class="space-y-4 text-slate-700 leading-relaxed">
          <p>
            Do you ever hear about someone on a hospital bed realizing their soul is hovering above the room, looking down, and then coming back into their body? That experience reveals a deep reality: <strong>our physical body houses a living soul!</strong>
          </p>
          <p>
            So when people die, where does the soul go? Who created us? Is there a judgment after death? Who is controlling things after we die?
          </p>
          <div class="bg-slate-900 text-white p-5 rounded-xl my-4">
            <p class="italic font-medium text-red-200">
              "The Bible says that God is our Creator, and after death, we will face judgment."
            </p>
            <span class="text-xs text-red-400 uppercase tracking-widest mt-1 block">— Hebrews 9:27</span>
          </div>
          <p>
            Think about it this way: <strong>If you want to go into someone's house, is it fair that they don't accept a complete stranger?</strong> In heaven, the Father has a holy protocol to follow if we want to be His children and enter His home when we die. He obviously will not accept anyone who didn't meet His requirement. We must have fellowship and truly get to know Jesus!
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

      <!-- Section 3: What Jesus Did & The Loving Character of God -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">3</span>
          The Two Main Things Jesus Did (An Amazing, Caring God)
        </h2>
        <div class="space-y-4 text-slate-700 leading-relaxed">
          <p>
            How is Jesus different from other religious figures? Jesus is a loving, caring God! When He walked on earth, He healed the sick, raised the dead, and commanded evil spirits to leave. He cared deeply for whoever believed in Him.
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div class="bg-red-50 p-5 rounded-xl border border-red-100">
              <h3 class="font-bold text-red-900 mb-2">1. Salvation of the Soul</h3>
              <p class="text-sm">
                Jesus died on the cross as a sacrifice for our sins, bridging the giant gap between humanity and the Father. He resurrected in 3 days, proving His victory over death!
              </p>
            </div>
            <div class="bg-red-50 p-5 rounded-xl border border-red-100">
              <h3 class="font-bold text-red-900 mb-2">2. The Gift of the Holy Spirit & Power</h3>
              <p class="text-sm">
                Jesus had to leave and go to heaven so that God could send the Holy Spirit in Jesus' name (Luke 3:16). He didn't leave us empty! The Holy Spirit is the Spirit of Jesus Christ helping, comforting, and guiding us.
              </p>
            </div>
          </div>

          <blockquote class="border-l-4 border-red-600 pl-4 py-2 italic text-slate-800 bg-red-50/50 rounded-r-lg">
            "What an amazing God! He suffered and died on the cross for us, sending His Holy Spirit to guide us in the right direction and teach us how to communicate with the Father."
          </blockquote>
        </div>
      </section>

      <!-- Section 4: The Holy Spirit & Your Body's Temple -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">4</span>
          The Holy Spirit: God Inside Your Body's Temple
        </h2>
        <div class="space-y-4 text-slate-700 leading-relaxed">
          <p>
            The Holy Spirit is for <em>after</em> you become a Christian. When you accept Christ, <strong>inside your body is a temple</strong>, and this temple needs a daily relationship with the Holy Spirit to connect with the Father in Jesus' Name!
          </p>
          <p>
            Our God is a loving and caring God. Not only do those who believe in Him go to heaven after death, but while we are living, His Spirit is right inside us—helping, comforting, and guiding us to the right direction.
          </p>
        </div>
      </section>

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

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Hell / Judgment Column -->
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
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
          </div>

          <!-- Heaven Column -->
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 mb-3">
                <span class="text-xl">✨</span>
                <h3 class="font-bold text-slate-900 uppercase tracking-wide text-sm">In Jesus Christ (Heaven)</h3>
              </div>
              <p class="text-emerald-600 font-bold text-xs mb-4 uppercase tracking-wider">Eternal Life with God</p>
              
              <div class="space-y-3 text-slate-700 text-sm">
                <blockquote class="border-l-2 border-emerald-500 pl-3 py-1 italic">
                  "In My Father’s house are many mansions... I go to prepare a place for you..." 
                  <span class="block not-italic font-bold text-slate-900 mt-1">— John 14:2-3</span>
                </blockquote>
                <blockquote class="border-l-2 border-emerald-500 pl-3 py-1 italic">
                  "And God will wipe away every tear from their eyes; there shall be no more death..." 
                  <span class="block not-italic font-bold text-slate-900 mt-1">— Revelation 21:4</span>
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 text-center space-y-4">
          <h3 class="text-lg font-bold uppercase tracking-wide text-slate-900">
            The Only Way to Salvation
          </h3>
          <div class="space-y-3 max-w-xl mx-auto text-left bg-white p-5 rounded-xl border border-slate-200 text-sm">
            <p class="text-slate-800 italic">
              "Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved." 
              <span class="block not-italic font-bold text-red-600 mt-1">— Acts 4:12</span>
            </p>
          </div>
          <p class="text-slate-900 font-bold text-sm sm:text-base pt-2">
            Trust in Jesus Christ alone today!
          </p>
        </div>
      </section>

      <!-- Salvation Steps Component -->
      <section>
        <SalvationSteps />
      </section>

      <!-- Walking With Jesus Component -->
      <section>
        <WalkingWithJesus />
      </section>

    </div>
  </div>
</template>

<style scoped>
.transition-hover {
  transition: all 0.3s ease;
}
</style>
