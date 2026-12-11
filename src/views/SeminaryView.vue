ited Dunamis University & Seminary Page (Compact)
<template>
  <div class="max-w-6xl mx-auto space-y-12">
    <header>
      <!-- Seminary Image Banner -->
      <div class="relative rounded-3xl overflow-hidden mt-10 shadow-2xl h-64 md:h-[500px] w-full">
        <img 
          src="/src/assets/images/seminary-school.png" 
          alt="United Dunamis University Banner" 
          class="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </header>

    <div class="bg-white text-slate-900 pb-12 px-6">
      <div class="max-w-5xl mx-auto space-y-8">
        
        <!-- Header -->
        <div class="text-center space-y-6">
          <h1 class="text-4xl md:text-5xl font-extrabold text-slate-950">
            United Dunamis University & Seminary
          </h1>
          <a href="https://uniteddunamis.com/" class="inline-block hover:opacity-80 transition-opacity">
            <img 
              src="/src/assets/images/school-logo.png" 
              alt="Seminary Logo" 
              class="h-24 w-auto mx-auto" 
            />
          </a> 
        </div>

        <!-- School Intro & Vision -->
        <section class="bg-slate-50 rounded-3xl border border-slate-200 p-8 md:p-10 shadow-sm">
          <h2 class="text-2xl font-bold text-slate-950 mb-6 text-center">School Introduction & Vision</h2>
          <div class="space-y-4 text-slate-700 leading-relaxed max-w-4xl mx-auto">
            <p>
              United Dunamis University & Seminary, under the leadership of President Rev. Paul (HeeBok) Kim, 
              is a vibrant theological institution dedicated to nurturing and sending out servants of the Lord 
              in obedience to His Great Commission.
            </p>
            <p>
              True to its name 'Dunamis', the school prepares students with explosive spiritual power. 
              As an independent seminary, we teach only the pure Gospel, upholding the value of the 
              precious blood of Jesus Christ.
            </p>
          </div>
          
          <div class="mt-8 bg-white border border-slate-200 p-6 rounded-2xl">
            <h3 class="text-xl font-bold text-slate-950 mb-4 text-center md:text-left">The President's Four Major Missions</h3>
            <ul class="grid md:grid-cols-2 gap-x-8 gap-y-3 text-slate-700">
              <li class="flex items-start gap-2"><span>•</span> <div><strong>Armed with the Word:</strong> Biblical academic foundation.</div></li>
              <li class="flex items-start gap-2"><span>•</span> <div><strong>Armed with Prayer:</strong> Spirituality through prayer.</div></li>
              <li class="flex items-start gap-2"><span>•</span> <div><strong>World Evangelism:</strong> Spreading the Gospel globally.</div></li>
              <li class="flex items-start gap-2"><span>•</span> <div><strong>Producing Pastors:</strong> Cultivating Christ-like servants.</div></li>
            </ul>
          </div>
        </section>

        <!-- Main Grid - Removed h-full to eliminate bottom gaps -->
        <div class="grid md:grid-cols-2 gap-6 items-start">
          
          <!-- Academic Programs -->
          <section class="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
            <h2 class="text-2xl font-bold text-slate-950 mb-4">Academic Programs</h2>
            <div class="space-y-4 text-slate-700 text-sm md:text-base">
              <p><strong>Undergraduate:</strong> Bachelor of Theology (B.Th)</p>
              <p><strong>Graduate:</strong> M.Div, M.Miss, M.CC</p>
              <p><strong>Doctoral:</strong> Th.D, D.Min, D.CC, Ph.D</p>
            </div>
          </section>

          <!-- Tuition -->
          <section class="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
            <h2 class="text-2xl font-bold text-slate-950 mb-4">Tuition (Per Semester)</h2>
            <table class="w-full text-left text-sm md:text-base">
              <tbody class="text-slate-700">
                <tr class="border-b border-slate-100">
                  <td class="py-2">Undergraduate</td>
                  <td class="py-2 font-semibold text-right">$800</td>
                </tr>
                <tr>
                  <td class="py-2">Graduate</td>
                  <td class="py-2 font-semibold text-right">$1,000</td>
                </tr>
              </tbody>
            </table>
          </section>

          <!-- Required Documents -->
          <section class="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
            <h2 class="text-2xl font-bold text-slate-950 mb-4">Required Documents</h2>
            <ul class="space-y-1 text-slate-700 text-sm">
              <li>1. Admission Application</li>
              <li>2. Recommendation Letter</li>
              <li>3. Transcripts & Graduation Certificate</li>
              <li>4. Statement of Faith</li>
              <li>5. 2 Photos & $30 Fee</li>
            </ul>
          </section>

          <!-- Contact/Submission -->
          <section class="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
            <h2 class="text-2xl font-bold text-slate-950 mb-4">Submission</h2>
            <div class="space-y-4 text-sm">
              <div>
                <p class="font-bold text-slate-900">NY: 646-431-1875</p>
                <p class="text-slate-500">76-11 Woodside Ave, Elmhurst, NY</p>
              </div>
              <div class="pt-2 border-t border-slate-100">
                <p class="font-bold text-slate-900">NJ: 201-566-8711</p>
                <p class="text-slate-500">309 State St, Hackensack, NJ</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  </div>
</template>