<script setup lang="ts">
import { ref } from 'vue'
import SalvationSteps from './SalvationSteps.vue'
import WalkingWithJesus from './WalkingWithJesus.vue'

const buttonText = ref('I Have Prayed This Prayer')

const handlePrayerAction = () => {
  buttonText.value = 'Praise God! Welcome to the Family of God.'
  alert('Glory to God! Your salvation is secure in Christ Jesus.')
}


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
    verses: ["When Jesus saw their faith, he said unto the city of the palsy, Son, thy sins be forgiven thee."],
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
              The Absolute Truth of Salvation
            </h2>
          </div>
        </div>
      </div>

      <!-- Header Section -->
      <header class="text-center bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <span class="inline-block bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
          The Absolute Truth
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Why Jesus Only? The Only Way to Salvation
        </h1>
        <p class="text-lg text-slate-600 italic max-w-2xl mx-auto">
          "Hallelujah! Let me ask you a question today—one that carries the weight of eternity: Who is Jesus to you, and how can your soul be saved?"
        </p>
        <div class="mt-6 p-4 bg-red-50 border-l-4 border-red-600 text-red-900 text-left rounded-r-lg max-w-2xl mx-auto text-sm">
          <strong>Core Truth:</strong> Jesus is not just a prophet—He is the eternal Son of God, and He is the only way to eternal life. No religion, no philosophy, and no other name under heaven can save a human soul.
        </div>
      </header>
      <!-- Section 1: Why Did Jesus Have to Come? -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">1</span>
          Why Did Jesus Have to Come?
        </h2>
        <div class="space-y-4 text-slate-700 leading-relaxed">
          <p>
            To understand why Jesus had to leave heaven and walk upon this earth, we must go back to the very beginning. God created the first humans, Adam and Eve, in His image, placing them in the Garden of Eden to live in unbroken fellowship with Him. But they chose to disobey God and rebel against His command. That was the first sin.
          </p>
          <p>
            The moment Adam and Eve sinned, something tragic happened: their relationship with God was completely disconnected. Sin built an impassable wall between a holy God and sinful humanity.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-2">The Sin That Carries Through Generations</h3>
              <ul class="list-disc list-inside space-y-2 text-sm">
                <li>Original sin passed down through the bloodline to every generation.</li>
                <li>Every human being—<strong>even as a newborn baby</strong>—is born with a sin nature inherited from Adam.</li>
                <li>Because of this inherited sin, every person is born spiritually separated from God, carrying guilt before a holy Creator.</li>
              </ul>
            </div>
            <div class="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-2">Why God Requires a Blood Sacrifice</h3>
              <p class="text-sm mb-2">God is absolute purity and holiness; He cannot fellowship with sin. His justice demands punishment:</p>
              <ul class="list-disc list-inside space-y-1 text-sm">
                <li>Sin brings death; forgiveness requires blood.</li>
                <li>Old Testament animal sacrifices were only temporary shadows pointing to Christ.</li>
                <li>No human prophet could fix a broken bloodline or pay an eternal debt.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>


       <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
    <h2 class="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
      <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm shrink-0">3</span>
      Why Did Jesus Have to Come?
    </h2>

    <div class="space-y-8 text-slate-700">
      
      <!-- 1. The Simple Problem -->
      <div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">The Broken Bridge</h3>
        <p class="leading-relaxed">
          In the beginning, humans had a perfect friendship with God. But when sin entered the world through Adam and Eve, that friendship was broken. It was like a giant canyon opened up between us and God. We couldn't jump across it on our own.
        </p>
      </div>

      <!-- 2. The Old Way (The Band-Aid) -->
      <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
        <h3 class="text-lg font-bold text-blue-900 mb-2">The "Old Way" of Forgiveness</h3>
        <p class="text-sm mb-3">
          Before Jesus, people used animal sacrifices (like lambs) to show they were sorry for their sins. A priest would offer the animal to God. 
        </p>
        <p class="text-sm font-medium">
          But there was a problem: <span class="text-blue-800">An animal's life isn't equal to a human's life.</span> It was like putting a small band-aid on a deep wound. It covered the sin for a moment, but it didn't fix the heart.
        </p>
      </div>

      <!-- 3. The Perfect Solution (Isaiah 53:5) -->
      <div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">The Promised Hero</h3>
        <p class="mb-4">
          God loved us too much to leave us broken. 700 years before Jesus was born, God promised to send someone who would take our "stripes" (our punishment) so we wouldn't have to:
        </p>
        <div class="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
          <p class="italic text-red-900 font-medium">
            "He was wounded for our mistakes, He was bruised for our sins... and by His stripes we are healed."
          </p>
          <p class="text-xs text-red-700 mt-1">— Isaiah 53:5</p>
        </div>
      </div>

      <!-- 4. Why Satan Was Scared -->
      <div class="bg-slate-900 text-white p-6 rounded-xl">
        <h3 class="text-lg font-bold mb-2 text-red-400">A Birth That Shook the World</h3>
        <p class="text-sm leading-relaxed opacity-90">
          When Jesus was born, the enemy (Satan) was terrified. He knew Jesus was the only one with <strong>"Divine Blood"</strong>—pure, sinless life—that could pay the debt forever. 
        </p>
        <p class="text-sm mt-3 opacity-90">
          Just like the enemy tried to kill baby <strong>Moses</strong> to keep Israel in slavery, he tried to use <strong>King Herod</strong> to kill baby Jesus. But God protected Him, because Jesus was born with a mission: <strong>To be the perfect sacrifice.</strong>
        </p>
      </div>

      <!-- 5. The Gift -->
      <div class="text-center pt-4">
        <p class="text-lg font-semibold text-slate-900">
          Jesus didn't just come to be a teacher. 
        </p>
        <p class="text-slate-600">
          He came to be the Bridge. His blood was the only payment big enough to bring you back to Father God.
        </p>
      </div>

    </div>
  </section>
      <!-- Section 2: Jesus Is the Son of God -->
  <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
    <h2 class="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
      <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm shrink-0">2</span>
      Jesus Is the Son of God, Not Just a Prophet
    </h2>
    
    <p class="text-slate-700 mb-8 text-lg leading-relaxed">
      A prophet is a messenger who points people to God. Jesus did something no prophet ever dared: He spoke and acted with the authority of God Himself.
    </p>

    <div class="space-y-6">
      <div 
        v-for="(point, index) in divinityPoints" 
        :key="index"
        class="bg-red-50 p-6 rounded-xl border border-red-100 transition-hover hover:shadow-md"
      >
        <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
          <h3 class="font-bold text-red-900 text-lg">
            {{ index + 1 }}. {{ point.title }}
          </h3>
          <span class="text-sm font-bold text-red-700 bg-red-100 px-3 py-1 rounded-full w-fit">
            {{ point.reference }}
          </span>
        </div>
        
        <div class="italic text-slate-800 mb-4 border-l-4 border-red-200 pl-4 py-1 space-y-2">
          <p v-for="(v, i) in point.verses" :key="i">"{{ v }}"</p>
        </div>
        
        <p class="text-sm text-slate-700 leading-relaxed">
          <span class="font-bold text-red-900 uppercase text-xs tracking-wider block mb-1">Explanation</span>
          <span v-html="point.explanation"></span>
        </p>
      </div>
    </div>
  </section>

      <!-- Section 3: The Supreme Sacrifice -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">3</span>
          The Supreme Sacrifice on the Cross (Divine Blood)
        </h2>
        <div class="space-y-4 text-slate-700 leading-relaxed">
          <p>
            Because human blood is tainted by the sin of Adam, no ordinary man, religious leader, or prophet could ever offer a blood sacrifice pure enough to pay for another person's sins. <strong>This is why Jesus had to come through a virgin birth.</strong>
          </p>
          <div class="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-2">
            <p class="text-sm">✨ <strong>The Virgin Birth & Divine Blood:</strong> Conceived by the power of the Holy Spirit (Matthew 1:20).</p>
            <ul class="list-disc list-inside text-sm space-y-1 pl-2">
              <li>Because His Father was God, His blood was pure, sinless, and divine.</li>
              <li>Because His mother was human, He could truly represent us in the flesh.</li>
              <li><strong>Only Jesus holds the divine authority to wash away sin</strong> and fully satisfy the justice of God the Father.</li>
            </ul>
          </div>
          <blockquote class="border-l-4 border-slate-900 pl-4 py-2 italic text-slate-800 bg-slate-50 rounded-r-lg">
            "But He was wounded for our transgressions, He was bruised for our iniquities; The chastisement for our peace was upon Him, and by His stripes we are healed." — <strong>Isaiah 53:5</strong>
          </blockquote>
        </div>
      </section>

      <!-- Section 4: Resurrection & Holy Spirit -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">4</span>
          His Victorious Resurrection & The Gift of the Holy Spirit
        </h2>
        <div class="space-y-4 text-slate-700 leading-relaxed">
          <p>
            Death could not hold Him. Three days after His crucifixion, Jesus rose physically from the dead! Today, Jesus Christ is seated at the right hand of God the Father in heaven, interceding for us.
          </p>
          <p>
            Before He ascended, He promised the Comforter. The <strong>Holy Spirit</strong> remains active on earth today, living inside every true believer. We are strongly encouraged to seek and receive the <strong>baptism of the Holy Spirit</strong>, who fills us with spiritual power and seals us for eternity.
          </p>
        </div>
      </section>

      <!-- Section 5: Eternal Choice (Heaven, Hell, and Judgment) -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0 space-y-8">
        <div class="flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">5</span>
          <h2 class="text-2xl font-bold text-slate-900">Your Eternal Choice: Heaven, Hell, and the Judgment</h2>
        </div>

        <div class="space-y-4 text-slate-700 leading-relaxed">
          <p>
            Many people mistakenly believe that when a person dies, everything simply stops and ceases to exist. However, God’s Word clearly reveals that physical death is only a doorway to eternity, followed by a definite judgment.
          </p>

          <div class="bg-slate-900 text-white rounded-xl p-6 text-center shadow-sm">
            <p class="text-base sm:text-lg font-serif italic mb-2 text-red-200">
              "It is appointed for men to die once, but after this the judgment."
            </p>
            <span class="text-xs font-bold tracking-widest text-red-400 uppercase">— Hebrews 9:27</span>
          </div>

          <p class="text-slate-700">
            The Bible explicitly teaches that eternity is divided into two destinations: <strong class="text-slate-900">Heaven</strong> for those who are saved through faith in Jesus Christ, and <strong class="text-slate-900">Hell</strong> for those who reject Him.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Hell / Judgment Column -->
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 mb-3">
                <span class="text-xl">⚠️</span>
                <h3 class="font-bold text-slate-900 uppercase tracking-wide text-sm">What the Bible Says About Hell</h3>
              </div>
              <p class="text-red-600 font-bold text-xs mb-4 uppercase tracking-wider">Eternal Separation & Judgment</p>
              
              <div class="space-y-3 text-slate-700 text-sm">
                <blockquote class="border-l-2 border-red-500 pl-3 py-1 italic">
                  "And these will go away into everlasting punishment, but the righteous into eternal life." 
                  <span class="block not-italic font-bold text-slate-900 mt-1">— Matthew 25:46</span>
                </blockquote>
                <blockquote class="border-l-2 border-red-500 pl-3 py-1 italic">
                  "And anyone not found written in the Book of Life was cast into the lake of fire." 
                  <span class="block not-italic font-bold text-slate-900 mt-1">— Revelation 20:15</span>
                </blockquote>
                <blockquote class="border-l-2 border-red-500 pl-3 py-1 italic">
                  "...to go to hell, into the fire that shall never be quenched." 
                  <span class="block not-italic font-bold text-slate-900 mt-1">— Mark 9:43</span>
                </blockquote>
              </div>
            </div>
            <p class="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 italic">
              Jesus Himself warned clearly about the reality of eternal punishment.
            </p>
          </div>

          <!-- Heaven Column -->
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 mb-3">
                <span class="text-xl">✨</span>
                <h3 class="font-bold text-slate-900 uppercase tracking-wide text-sm">What the Bible Says About Heaven</h3>
              </div>
              <p class="text-emerald-600 font-bold text-xs mb-4 uppercase tracking-wider">Eternal Life with God</p>
              
              <div class="space-y-3 text-slate-700 text-sm">
                <blockquote class="border-l-2 border-emerald-500 pl-3 py-1 italic">
                  "In My Father’s house are many mansions... I go to prepare a place for you... that where I am, there you may be also." 
                  <span class="block not-italic font-bold text-slate-900 mt-1">— John 14:2-3</span>
                </blockquote>
                <blockquote class="border-l-2 border-emerald-500 pl-3 py-1 italic">
                  "And God will wipe away every tear from their eyes; there shall be no more death, nor sorrow, nor crying..." 
                  <span class="block not-italic font-bold text-slate-900 mt-1">— Revelation 21:4</span>
                </blockquote>
              </div>
            </div>
            <p class="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500 italic">
              God promises eternal glory and fellowship to those who surrender to Jesus.
            </p>
          </div>
        </div>

        <div class="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 text-center space-y-4">
          <h3 class="text-lg font-bold uppercase tracking-wide text-slate-900">
            The Only Way to Escape Judgment
          </h3>
          <p class="text-slate-600 text-sm max-w-xl mx-auto">
            Salvation and eternal life in heaven are found exclusively in Jesus Christ. There is no other path:
          </p>

          <div class="space-y-3 max-w-xl mx-auto text-left bg-white p-5 rounded-xl border border-slate-200 text-sm">
            <p class="text-slate-800 italic">
              "I am the way, the truth, and the life. No one comes to the Father except through Me." 
              <span class="block not-italic font-bold text-red-600 mt-1">— John 14:6</span>
            </p>
            <hr class="border-slate-100">
            <p class="text-slate-800 italic">
              "Nor is there salvation in any other, for there is no other name under heaven given among men by which we must be saved." 
              <span class="block not-italic font-bold text-red-600 mt-1">— Acts 4:12</span>
            </p>
          </div>

          <p class="text-slate-900 font-bold text-sm sm:text-base pt-2">
            Because death is certain and judgment follows, <span class="text-red-600">today is the day of salvation.</span> Trust in Jesus Christ alone before it is too late.
          </p>
        </div>
      </section>

      <!-- Salvation Steps Component -->
      <section>
        <SalvationSteps />
      </section>

     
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