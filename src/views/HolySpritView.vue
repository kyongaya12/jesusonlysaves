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
          
        <!-- Gift 1: Salvation -->     
        <div class="space-y-6">
          <img :src="welcomeaschildofgod" class="w-full h-auto rounded-3xl shadow-lg" />
          <h3 class="text-2xl font-bold text-red-900">Salvation of the Soul</h3>
          <p class="text-slate-700 text-lg leading-relaxed">
            Through the divine blood of Jesus, your sins are washed away. When you confess and believe, the wall of sin between you and the Father is broken down. Jesus' victory over death makes your eternal life possible.
          </p>
          <p class="text-sm font-bold text-red-700">— John 3:16 · Romans 10:9</p>
        </div>
</div>

 <div class="w-full py-16 px-6 bg-slate-50">
    <div class="max-w-3xl mx-auto">
      <h2 class="text-3xl font-black text-slate-900 mb-8 text-center">Your Journey Ahead</h2>
      
      <div class="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
        <p class="text-lg text-slate-700 mb-8 leading-relaxed">
            When you accept Jesus as your Savior, your relationship with the Father is restored. 
          Before knowing Him, you were separated from the Creator of heaven and earth. 
          But now, as a child of God, you are never alone. You have been welcomed into 
          a vast heavenly family, and you are fully embraced by the Father’s constant 
          love and attention.
        </p>

        <div class="space-y-6">
          <div class="flex gap-4">
            <div class="text-2xl mt-1">📖</div>
            <div>
              <h4 class="font-bold text-slate-900">Build Your Foundation</h4>
              <p class="text-slate-600 text-sm">Read the Bible and pray every day. This is how you hear from God and speak to Him.</p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-2xl mt-1">⛪</div>
            <div>
              <h4 class="font-bold text-slate-900">Connect with the Family</h4>
              <p class="text-slate-600 text-sm">Start attending a local church. This is where you find community and prepare for water baptism as a public declaration of your faith.</p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-2xl mt-1">🔥</div>
            <div>
              <h4 class="font-bold text-slate-900">Grow in Power</h4>
              <p class="text-slate-600 text-sm">As your zeal for Jesus grows, seek the baptism of the Holy Spirit. He will equip you with power, preparing you to stand as a soldier in God’s army, ready to serve His Kingdom.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="w-full bg-slate-900 py-24 mt-20 rounded-3xl px-6 md:px-12 text-white">
    <div class="max-w-5xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-black mb-6 tracking-tight">
          You Are Never Alone
        </h2>
        <div class="w-24 h-1 bg-indigo-500 mx-auto rounded-full"></div>
      </div>

      <!-- Main Content Grid -->
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Left: Narrative -->
        <div class="space-y-6">
          <h3 class="text-2xl font-bold text-indigo-300">The Heavenly Host Welcomes You</h3>
          <p class="text-slate-300 leading-relaxed text-lg">
            When you placed your faith in Jesus, something extraordinary happened in the spiritual realm. You were not only adopted by the Father, but you were also welcomed into a new community. The angels of God—the heavenly host—rejoice over your decision.
          </p>
          <p class="text-slate-400 leading-relaxed">
            Scripture tells us that these ministering spirits are sent forth to serve those who will inherit salvation. You are now under the watch of Heaven, protected and encouraged as you walk your new path.
          </p>
        </div>

        <!-- Right: Scripture Card -->
        <div class="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
          <div class="text-indigo-400 text-4xl mb-6">✨</div>
          <blockquote class="text-xl italic text-slate-200 mb-6 leading-relaxed">
            "Are they not all ministering spirits sent forth to minister for those who will inherit salvation?"
          </blockquote>
          <cite class="text-indigo-300 font-bold uppercase tracking-widest text-xs">— Hebrews 1:14</cite>
          
          <div class="mt-8 pt-6 border-t border-slate-700">
            <p class="text-slate-400 text-sm">
              There is joy in the presence of the angels of God over one sinner who repents. You are known, you are watched over, and you are part of His Kingdom.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>




   <div class="w-full py-8 px-4">
    <!-- Grid container: 1 column on mobile, 3 on desktop -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="angel in angels" :key="angel.name" class="overflow-hidden rounded-xl shadow-lg">
        <img 
          :src="angel.image" 
          :alt="angel.name" 
         class="w-full h-auto object-contain" 
        />
      </div>
    </div>
  </div>

  <div class="w-full py-16 px-6 bg-slate-50">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-black text-slate-900 mb-10 text-center">Your New Spiritual Toolbox</h2>
      
      <div class="grid md:grid-cols-2 gap-8">
        <!-- Baptism Section -->
        <div class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 class="text-xl font-bold text-indigo-600 mb-4">1. Baptism: Your Internal Transformation</h3>
          <p class="text-slate-600 mb-6 leading-relaxed">
            Baptism (Water, Spirit, and Fire) is how you <strong>deepen your relationship with God</strong>. It is the process of being cleansed, filled, and empowered from within.
          </p>
          <div class="bg-indigo-50 p-4 rounded-xl">
            <p class="text-sm font-bold text-indigo-900 mb-2">How to use it:</p>
            <ul class="text-sm text-indigo-800 space-y-2">
              <li>• <strong>Obey:</strong> Take the step of water baptism to declare your faith.</li>
              <li>• <strong>Surrender:</strong> Daily ask the Holy Spirit to lead and guide your thoughts.</li>
              <li>• <strong>Refine:</strong> Welcome the "fire" of God’s Word to shape your character.</li>
            </ul>
          </div>
        </div>

        <!-- Angels Section -->
        <div class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 class="text-xl font-bold text-emerald-600 mb-4">2. Angels: Your External Support</h3>
          <p class="text-slate-600 mb-6 leading-relaxed">
            Angelic ministry is how you <strong>experience God’s care in your environment</strong>. They are not for you to "control," but for you to be encouraged by as you walk your path.
          </p>
          <div class="bg-emerald-50 p-4 rounded-xl">
            <p class="text-sm font-bold text-emerald-900 mb-2">How to use it:</p>
            <ul class="text-sm text-emerald-800 space-y-2">
              <li>• <strong>Trust:</strong> Rest in the fact that God has assigned help for your journey.</li>
              <li>• <strong>Observe:</strong> Look for how God provides protection and comfort in hard times.</li>
              <li>• <strong>Worship:</strong> Keep your focus on God, the Lord of the Hosts, who sends them.</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div class="mt-10 text-center">
        <p class="text-slate-500 italic">
          "One changes your heart, the other guards your path. Both are gifts from your Father."
        </p>
      </div>
    </div>
  </div>



<div class="w-full py-16 px-6 bg-slate-50">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-black text-slate-900 mb-4">Following the Master</h2>
        <p class="text-lg text-slate-600 max-w-2xl mx-auto">
          Jesus Himself showed us the way to follow Him—this is what it means to be a disciple. 
          To walk in His footsteps, we follow His example of life through these steps:
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div class="text-3xl mb-3">💧</div>
          <h3 class="text-xl font-bold text-indigo-700 mb-2">Water Baptism</h3>
          <p class="text-slate-600 text-sm leading-relaxed">
            The first step of obedience, identifying with Jesus’ death and resurrection.
          </p>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div class="text-3xl mb-3">🌱</div>
          <h3 class="text-xl font-bold text-indigo-700 mb-2">Spiritual Maturation</h3>
          <p class="text-slate-600 text-sm leading-relaxed">
            Growing in your relationship with Him daily through the Word and prayer.
          </p>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div class="text-3xl mb-3">🕊️</div>
          <h3 class="text-xl font-bold text-indigo-700 mb-2">Baptism of the Holy Spirit</h3>
          <p class="text-slate-600 text-sm leading-relaxed">
            Being filled with His presence and power to walk as He walked.
          </p>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div class="text-3xl mb-3">🔥</div>
          <h3 class="text-xl font-bold text-indigo-700 mb-2">Baptism of Fire</h3>
          <p class="text-slate-600 text-sm leading-relaxed">
            For those who carry a deep, burning zeal for Jesus—the refining power that equips you as a soldier in God’s army.
          </p>
        </div>
      </div>
    </div>
  </div>



  <!-- Image Card Container: Limited width and centered -->
  <div class="max-w-3xl mx-auto">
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
 
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-4">
    <div class="space-y-4">
      <p class="text-lg text-slate-800 leading-relaxed">
        Even <strong>Jesus Himself</strong> received the baptism of the Holy Spirit and power (Holy Sprit Fire) before He began His Father's work. Until He was thirty, He lived an ordinary life.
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


   <!-- Comparison: Water, Spirit, and Fire Baptism -->
    <div class="w-full bg-white-50 mt-20 py-16 px-6 md:px-12">
    <!-- Header -->
    <div class="mb-12 text-center">
      <h1 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
        Baptism Comparison
      </h1>
      <p class="text-slate-500 mt-4 max-w-2xl mx-auto">
        Understanding the distinct roles of water, spirit, and fire in the believer's journey.
      </p>
    </div>

    <!-- Table Wrapper -->
    <div class="w-full bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b border-slate-100">
              <th class="p-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] w-[15%]">Feature</th>
              <th class="p-8 text-left font-black text-blue-700 bg-blue-50/50 w-[28%]">
                <div class="flex items-center gap-3 text-2xl"><span>💧</span> Water Baptism</div>
              </th>
              <th class="p-8 text-left font-black text-indigo-700 bg-indigo-50/50 w-[28%]">
                <div class="flex items-center gap-3 text-2xl"><span>🕊️</span> Spirit Baptism</div>
              </th>
              <th class="p-8 text-left font-black text-orange-700 bg-orange-50/50 w-[28%]">
                <div class="flex items-center gap-3 text-2xl"><span>🔥</span> Fire Baptism</div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="(row, index) in baptismData" :key="index" class="hover:bg-slate-50 transition-colors">
              <td class="p-8 font-bold text-slate-900 text-sm bg-slate-50/50">{{ row.feature }}</td>
              
              <td class="p-8 border-r border-slate-50">
                <div class="text-slate-800 font-medium leading-relaxed mb-4">{{ row.water.text }}</div>
                <div class="text-xs italic text-slate-400 mb-4">"{{ row.water.verse }}"</div>
                <span class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black uppercase tracking-widest">{{ row.water.ref }}</span>
              </td>

              <td class="p-8 border-r border-slate-50">
                <div class="text-slate-800 font-medium leading-relaxed mb-4">{{ row.spirit.text }}</div>
                <div class="text-xs italic text-slate-400 mb-4">"{{ row.spirit.verse }}"</div>
                <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-widest">{{ row.spirit.ref }}</span>
              </td>

              <td class="p-8">
                <div class="text-slate-800 font-medium leading-relaxed mb-4">{{ row.fire.text }}</div>
                <div class="text-xs italic text-slate-400 mb-4">"{{ row.fire.verse }}"</div>
                <span class="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[10px] font-black uppercase tracking-widest">{{ row.fire.ref }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>


 <div class="max-w-4xl mx-auto px-4 py-12">
        <!-- Gift 1: Water Baptism -->
        <div class="space-y-6">
          <img :src="waterbaptismImg" class="w-full h-auto rounded-3xl shadow-lg" />
             <!-- 1. WATER BAPTISM -->
      <div class="flex flex-col bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
        <div class="flex items-center gap-3 mb-4">
          <div class="p-3 bg-blue-50 rounded-full text-blue-600">
            <span class="text-2xl">💧</span>
          </div>
          <h2 class="text-xl font-bold text-gray-800">1. The Baptism of Water</h2>
        </div>
        
        <p class="text-gray-600 leading-relaxed mb-6">
          Jesus commanded us to be baptized as a public testimony of our faith. Water baptism is a physical "burial"—it represents your old, sinful life being buried with Christ and your new, redeemed life rising to walk in His light. It is your outward sign of an inward change.
        </p>

        <div class="mt-auto">
          <h3 class="font-bold text-blue-700 text-sm uppercase tracking-wider mb-2">How to receive this gift:</h3>
          <p class="text-sm text-gray-500 mb-4">
            Once you have believed in your heart and confessed with your mouth that Jesus is Lord, you should seek to be baptized in water. Approach your church or a fellow believer to arrange this act of obedience. By being immersed, you are telling the world that you belong to Jesus Christ!
          </p>
          <div class="pt-4 border-t border-gray-100 text-blue-600 font-bold text-xs">
            — Matthew 28:19 · Romans 6:4 · Acts 2:38
          </div>
        </div>
      </div>
        </div>
</div>
        <div class="max-w-4xl mx-auto px-4 py-12">
    <!-- Gift 2: The Baptism of the Holy Spirit (The Indwelling) -->
    <div class="space-y-8 bg-white rounded-3xl overflow-hidden border border-indigo-50 shadow-sm">
      
      <!-- Image Header -->
      <div class="relative group">
        <img 
          :src="holySpiritIndwellingImg" 
          alt="Indwelling Holy Spirit" 
          class="w-full h-auto rounded-3xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.01]" 
        />
        <div class="absolute bottom-6 left-6 bg-indigo-600/90 backdrop-blur-md px-5 py-2 rounded-full shadow-lg border border-white/20">
          <p class="text-white text-[10px] font-black tracking-[0.2em] uppercase">The Indwelling Presence</p>
        </div>
      </div>

      <!-- Content Section -->
      <div class="px-2 space-y-6">
        <div class="space-y-2">
          <h3 class="text-3xl font-black text-indigo-950 tracking-tight">
            2. The Baptism of the Holy Spirit
          </h3>
          <p class="text-indigo-600 font-bold text-lg flex items-center gap-2">
            <span class="bg-indigo-100 px-3 py-1 rounded-lg text-sm uppercase tracking-widest">The Indwelling</span>
            <span>🕊️</span>
          </p>
        </div>

        <div class="space-y-5">
          <p class="text-slate-700 text-lg leading-relaxed">
            Jesus promised not to leave us as orphans. This baptism is the <strong>Indwelling</strong> of the Holy Spirit—the moment He comes to live <strong>permanently inside you</strong>, walking with you through every moment of daily life.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100">
              <h4 class="text-indigo-900 font-bold text-sm mb-2 uppercase tracking-tighter">The Comforter</h4>
              <p class="text-slate-600 text-sm">He is your Helper—comforting your heart in sorrow, counseling your decisions, and guiding you away from sin.</p>
            </div>
            <div class="bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100">
              <h4 class="text-indigo-900 font-bold text-sm mb-2 uppercase tracking-tighter">The Temple</h4>
              <p class="text-slate-600 text-sm">Your body becomes the Temple of the Living God, a sacred place where the "Still Small Voice" leads you into all truth.</p>
            </div>
          </div>

          <!-- Book of Acts / Paul Section -->
          <div class="bg-slate-900 p-8 rounded-3xl text-white shadow-xl relative">
            <div class="absolute top-4 right-6 text-indigo-400/20 text-6xl font-serif">"</div>
            <p class="text-indigo-100 leading-relaxed mb-4 relative z-10">
              As recorded in the <strong>Book of Acts</strong>, this indwelling often manifests with supernatural signs. Just as the believers saw "tongues of fire" and spoke in other languages, this gift empowers your spirit.
            </p>
            <p class="text-white font-medium italic border-l-2 border-indigo-500 pl-4 py-1">
              "I thank God that I speak in tongues more than all of you." <span class="text-indigo-400 not-italic text-xs ml-2">— Apostle Paul</span>
            </p>
          </div>
        </div>

        <!-- How to Receive -->
        <div class="bg-slate-50 p-8 rounded-3xl border border-slate-200">
          <h4 class="font-black text-indigo-700 text-xs uppercase tracking-[0.2em] mb-4">How to receive this gift:</h4>
          <p class="text-slate-600 leading-relaxed mb-6">
            After you are saved, this gift is a promise you must actively claim. Pray to Jesus and confess your sins with a sincere heart. Invite Him to fill your body. The Father is faithful to give the Spirit to those who ask Him!
          </p>
          
          <div class="flex flex-wrap gap-4 pt-6 border-t border-slate-200">
            <span class="text-[10px] font-black text-slate-400 tracking-widest">JOHN 14:17</span>
            <span class="text-[10px] font-black text-slate-400 tracking-widest">ACTS 2:3-4</span>
            <span class="text-[10px] font-black text-slate-400 tracking-widest">1 CORINTHIANS 14:18</span>
            <span class="text-[10px] font-black text-slate-400 tracking-widest">LUKE 11:13</span>
          </div>
        </div>
      </div>
    </div>
        </div>

        <!-- Gift 3: Power -->
         <div class="max-w-4xl mx-auto px-4 py-12">
    <!-- Combined Gift 3: The Baptism of Fire & Power -->
    <div class="space-y-8 bg-white p-2 rounded-3xl">
      
      <!-- Image Header -->
      <div class="relative group">
        <img 
          :src="holySpiritPowerImg" 
          alt="Holy Spirit Power" 
          class="w-full h-auto rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]" 
        />
        <div class="absolute bottom-6 left-6 bg-red-900/80 backdrop-blur-md px-4 py-2 rounded-full">
          <p class="text-white text-xs font-black tracking-widest uppercase">Refined by Fire</p>
        </div>
      </div>

      <!-- Content Section -->
      <div class="px-2 space-y-6">
        <h3 class="text-3xl font-black text-red-900 flex items-center gap-3">
        3. The Outpouring of Power (Baptism of Holy Spirit Fire)🔥
        </h3>

        <div class="space-y-4">
          <p class="text-slate-700 text-lg leading-relaxed">
            The fire of God is for <strong>purification and power.</strong> It burns away the "chaff"—the parts of our character that don't please God—and ignites a holy zeal within your soul to witness for Christ with boldness and authority.
          </p>

          <p class="text-slate-700 text-lg leading-relaxed">
            Have you ever wondered why some believers can <strong>heal the sick, cast out demons, and prophesy</strong>? These power gifts truly exist. However, understand that <strong>not every believer receives them.</strong> They are typically manifested in mature believers refined through deep prayer and the heat of life's challenges.
          </p>
        </div>

        <!-- The Furnace Quote -->
        <div class="bg-slate-50 p-8 rounded-3xl border border-slate-200 relative">
          <span class="absolute top-[-15px] left-8 bg-white px-3 text-red-900 font-bold text-sm uppercase tracking-widest">The Process</span>
          <p class="italic text-slate-600 text-lg leading-relaxed">
            "If you are going through an extreme trial, do not lose heart—that very trial may be the <strong>furnace</strong> where God forms your anointing."
          </p>
        </div>

        <!-- How to Receive -->
        <div class="bg-red-50 p-6 rounded-2xl border border-red-100">
          <h4 class="font-black text-red-900 text-xs uppercase tracking-[0.2em] mb-3">How to receive this gift:</h4>
          <p class="text-slate-700 leading-relaxed mb-4">
            Surrender your whole life as a living sacrifice. Ask the Lord to refine you and set your heart on fire for His Kingdom. As you walk through trials with faith, His fire purifies your "gold" and empowers you to be a light in the darkness.
          </p>
          <div class="flex flex-wrap gap-2 pt-4 border-t border-red-200">
            <span class="text-[10px] font-black text-red-800 bg-red-100 px-2 py-1 rounded">MATTHEW 3:11</span>
            <span class="text-[10px] font-black text-red-800 bg-red-100 px-2 py-1 rounded">ACTS 2:3</span>
            <span class="text-[10px] font-black text-red-800 bg-red-100 px-2 py-1 rounded">1 PETER 1:7</span>
            <span class="text-[10px] font-black text-red-800 bg-red-100 px-2 py-1 rounded">HEBREWS 12:29</span>
          </div>
        </div>
      </div>
    </div>
         </div>
    
<!--the divine fire-->
 <div class="max-w-full mx-auto px-4 py-12">
    <div class="max-w-3xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      <!-- Header -->
      <div class="bg-orange-600 p-6">
        <h1 class="text-3xl font-bold text-white text-center">The Divine Fire</h1>
        <p class="text-orange-100 text-center mt-2">From God’s Presence to Earth</p>
      </div>

      <div class="p-6 space-y-8">
        <!-- Section 1 -->
        <section>
          <h2 class="text-xl font-semibold text-gray-800 border-b pb-2 mb-4">1. The Source: God’s Presence</h2>
          <p class="text-gray-600 mb-4">Fire in the Bible is a theophany—a visible manifestation of God.</p>
          <ul class="space-y-3">
            <li class="bg-gray-50 p-3 rounded"><strong>The Burning Bush (Exodus 3:2):</strong> Moses encountered the "Angel of the Lord" in a flame of fire. The bush was not consumed, signifying the holy, uncreated presence of God.</li>
            <li class="bg-gray-50 p-3 rounded"><strong>The Coal from the Altar (Isaiah 6:6):</strong> A seraph used a live coal from the altar to purge Isaiah’s sin, acting as an instrument of purification.</li>
            <li class="bg-gray-50 p-3 rounded"><strong>The Nature of God (Hebrews 12:29):</strong> "For our 'God is a consuming fire.'" This anchors the concept in God's holy essence.</li>
          </ul>
        </section>

        <!-- Section 2 -->
        <section>
          <h2 class="text-xl font-semibold text-gray-800 border-b pb-2 mb-4">2. Jesus as the Bearer of that Fire</h2>
          <p class="text-gray-600 mb-4">Jesus claims to carry this divine, transformative presence into the world.</p>
          <div class="bg-orange-50 p-4 rounded border-l-4 border-orange-500">
            <p class="italic text-gray-700">"I have come to bring fire on the earth, and how I wish it were already kindled!" (Luke 12:49)</p>
          </div>
          <p class="mt-4 text-gray-600"><strong>The Baptism of Power (Matthew 3:11):</strong> John the Baptist confirms: "He will baptize you with the Holy Spirit and fire."</p>
        </section>

        <!-- Section 3 -->
        <section>
          <h2 class="text-xl font-semibold text-gray-800 border-b pb-2 mb-4">3. The Purpose: Kindling the Kingdom</h2>
          <p class="text-gray-600 mb-4">Jesus releases the power of God’s kingdom to:</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-red-50 p-4 rounded text-center">
              <h3 class="font-bold text-red-700">Purify</h3>
              <p class="text-sm text-gray-600">Cleansing those who receive Him.</p>
            </div>
            <div class="bg-yellow-50 p-4 rounded text-center">
              <h3 class="font-bold text-yellow-700">Judge</h3>
              <p class="text-sm text-gray-600">Separating truth from falsehood.</p>
            </div>
            <div class="bg-blue-50 p-4 rounded text-center">
              <h3 class="font-bold text-blue-700">Transform</h3>
              <p class="text-sm text-gray-600">Igniting new life in believers.</p>
            </div>
          </div>
        </section>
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
import welcomeaschildofgod from '@/assets/images/welcome-as-child-of-god.png'
import waterbaptismImg from '@/assets/images/water-baptism.png'
import holySpiritIndwellingImg from '@/assets/images/baptism of the holy sprit.png'
import holySpiritPowerImg from '@/assets/images/baptism of holy sprit fire.png'
import holySpiritBaptismImg from '@/assets/images/holy-sprit-baptism-require.png'
import baptismBannerImg from '@/assets/images/baptism-of-holy-sprit.png'


const baptismData = [
  {
    feature: "The Element",
    water: { text: "Physical Water", verse: "See, here is water! What prevents me from being baptized?", ref: "Acts 8:36" },
    spirit: { text: "The Holy Spirit", verse: "I indeed baptize you with water... He will baptize you with the Holy Spirit...", ref: "Mark 1:8" },
    fire: { text: "Divine Fire", verse: "He will baptize you with the Holy Spirit and fire.", ref: "Luke 3:16" }
  },
  {
    feature: "The Administrator",
    water: { text: "A Human (Minister/Disciple)", verse: "Jesus himself did not baptize, but only his disciples.", ref: "John 4:2" },
    spirit: { text: "Jesus Christ", verse: "He [Jesus] is the one who baptizes with the Holy Spirit.", ref: "John 1:33" },
    fire: { text: "Jesus Christ", verse: "His winnowing fork is in his hand... the chaff he will burn with unquenchable fire.", ref: "Matthew 3:12" }
  },
  {
    feature: "The Purpose",
    water: { text: "Public Profession & Burial", verse: "We were buried therefore with him by baptism into death...", ref: "Romans 6:4" },
    spirit: { text: "New Birth & Inward Seal", verse: "He saved us... by the washing of regeneration and renewal of the Holy Spirit.", ref: "Titus 3:5" },
    fire: { text: "Purification & Empowerment", verse: "And divided tongues as of fire appeared to them and rested on each one of them.", ref: "Acts 2:3" }
  },
  {
    feature: "The Result",
    water: { text: "Identification with the Church", verse: "Those who received his word were baptized, and there were added that day about 3,000 souls.", ref: "Acts 2:41" },
    spirit: { text: "Spiritual Power & Unity", verse: "But you will receive power when the Holy Spirit has come upon you...", ref: "Acts 1:8" },
    fire: { text: "Refining & Holy Zeal", verse: "For our God is a consuming fire.", ref: "Hebrews 12:29" }
  }
];


// Ensure these imports match your actual file paths
import michaelImg from '@/assets/images/angel-michael.png'
import gabrielImg from '@/assets/images/angel-gabriel.png'
import raphaelImg from '@/assets/images/angel-raphael.png'
import seraphimImg from '@/assets/images/angel-seraphim.png'
import cherubimImg from '@/assets/images/angel-cherubim.png'
import thronesImg from '@/assets/images/angel-thrones.png'
import dominionsImg from '@/assets/images/angel-dominions.png'
import virtuesImg from '@/assets/images/angel-virtues.png'
import powersImg from '@/assets/images/angel-powers.png'
import principalitiesImg from '@/assets/images/angel-principalities.png'
import archangelsImg from '@/assets/images/angel-archangels.png'
import ministeringImg from '@/assets/images/angel-ministering.png'

const angels = [
  { name: 'Michael', image: michaelImg },
  { name: 'Gabriel', image: gabrielImg },
  { name: 'Raphael', image: raphaelImg },
  { name: 'Seraphim', image: seraphimImg },
  { name: 'Cherubim', image: cherubimImg },
  { name: 'Thrones', image: thronesImg },
  { name: 'Dominions', image: dominionsImg },
  { name: 'Virtues', image: virtuesImg },
  { name: 'Powers', image: powersImg },
  { name: 'Principalities', image: principalitiesImg },
  { name: 'Archangels', image: archangelsImg },
  { name: 'Ministering Spirits', image: ministeringImg }
]
</script>
