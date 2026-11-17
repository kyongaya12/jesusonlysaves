<script setup lang="ts">
import { ref } from 'vue'
import SalvationSteps from './SalvationSteps.vue'

const buttonText = ref('I Have Prayed This Prayer')

const handlePrayerAction = () => {
  buttonText.value = 'Praise God! Welcome to the Family of God.'
  alert('Glory to God! Your salvation is secure in Christ Jesus.')
}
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

      <!-- Section 2: Jesus Is the Son of God -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0">
        <h2 class="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <span class="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm">2</span>
          Jesus Is the Son of God, Not Just a Prophet
        </h2>
        <p class="text-slate-700 mb-4">
          Throughout the Gospels, Jesus claimed authority that belonged to God alone. A prophet points people to God; Jesus stood before humanity and declared His divine nature:
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div class="bg-red-50 p-4 rounded-xl border border-red-100">
            <p class="font-bold text-red-900 text-sm">Forgave Sins</p>
            <p class="text-xs text-red-700 mt-1">Mark 2:5</p>
          </div>
          <div class="bg-red-50 p-4 rounded-xl border border-red-100">
            <p class="font-bold text-red-900 text-sm">Accepted Worship</p>
            <p class="text-xs text-red-700 mt-1">Matthew 14:33</p>
          </div>
          <div class="bg-red-50 p-4 rounded-xl border border-red-100">
            <p class="font-bold text-red-900 text-sm">"Before Abraham, I AM"</p>
            <p class="text-xs text-red-700 mt-1">John 8:58</p>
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

      <img src="/src/assets/images/walking-with-jesus.png" />

      <!-- BRIDGE SECTION: Your New Walk in Christ -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0 space-y-6">
        <div class="text-center max-w-2xl mx-auto space-y-3">
       
          <span class="inline-block bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Growing in Your Faith
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Your New Walk With Jesus
          </h2>
          <p class="text-slate-600 text-sm leading-relaxed">
            Now that you have accepted Jesus as your Lord and Savior, a wonderful new spiritual journey begins. Here is how to grow strong in your faith:
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-sm">📖</div>
            <h3 class="font-bold text-slate-900 text-base">Read God's Word Daily</h3>
            <p class="text-slate-700 text-sm leading-relaxed">
              Immerse yourself in the Holy Bible. If you are looking for where to start, the <strong>Gospel of John</strong> in the New Testament is especially easy to read and understand, revealing the deep love and heart of Jesus.
            </p>
          </div>

          <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-sm">🙏</div>
            <h3 class="font-bold text-slate-900 text-base">Pray to the Father in Jesus' Name</h3>
            <p class="text-slate-700 text-sm leading-relaxed">
              Talk to God the Father openly and honestly about everything. When you finish your prayers, always pray and close in <strong>Jesus' name</strong>, because He is our mediator and the only way to the Father.
            </p>
          </div>
        </div>

        <div class="bg-red-50 p-6 sm:p-8 rounded-2xl border border-red-100 space-y-4">
          <h3 class="font-bold text-red-900 text-lg flex items-center gap-2">
            <span>🔥</span> Why You Need the Baptism of the Holy Spirit
          </h3>
          <p class="text-slate-700 text-sm sm:text-base leading-relaxed">
            As you walk this spiritual path, you will face many temptations and trials from the world and sin. In our own human strength, overcoming temptation is impossible. That is why receiving the <strong>baptism of the Holy Spirit</strong> is not just a suggestion—it is a vital command from Jesus.
          </p>
          <p class="text-slate-700 text-sm sm:text-base leading-relaxed">
            When you walk with the Holy Spirit, He leads you directly into the truth and gives you the supernatural power and guidance you need to walk victoriously with Jesus every single day.
          </p>
        </div>
      </section>

      <!-- Section 6: The Holy Spirit Banner & Teaching -->
      <section class="bg-white shadow-none sm:shadow-sm sm:rounded-2xl p-6 sm:p-8 border-0 space-y-6">
        
        <!-- Large Holy Spirit / Divine Light Banner Image -->
        <div class="relative w-full h-64 sm:h-80 sm:rounded-2xl overflow-hidden shadow-none sm:shadow-md">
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

        <!-- Final Callout Banner with Closing Sentence -->
        <section class="bg-gradient-to-br from-amber-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl text-center space-y-4">
          <span class="bg-amber-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            The Bridegroom is Coming
          </span>
          <h3 class="text-xl sm:text-2xl font-bold">Keep Your Lamp Burning Bright</h3>
          <p class="text-slate-200 text-sm max-w-2xl mx-auto leading-relaxed">
            "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven." Keep walking in obedience, fueled by His daily grace, until the glorious day of His return!
          </p>
          <div class="pt-4 border-t border-white/10 text-xs sm:text-sm italic font-medium text-amber-200">
            "May our lamps never grow dim, our faith never waver, and our lives forever glorify the King until we finally hear Him say, 'Welcome home, My faithful child.'"
          </div>
        </section>

      </section>

    </div>
  </div>
</template>

<style scoped>
/* Optional scoped styles */
</style>
