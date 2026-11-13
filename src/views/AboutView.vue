<template>
  <div class="about-page">
    <!-- HEADER SECTION -->
    <section class="bg-slate-900 py-20 text-center text-white">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
          Our <span class="text-red-600">Mission</span>
        </h1>
        <p class="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium uppercase tracking-widest">
          Proclaiming Jesus Christ in the Heart of Manhattan
        </p>
      </div>
    </section>

    <!-- CORE MESSAGE SECTION -->
    <section class="py-16 container mx-auto px-4">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="text-3xl font-black uppercase tracking-tight mb-6 border-l-4 border-red-600 pl-4">
            The Proclamation
          </h2>
          <p class="text-slate-700 leading-relaxed mb-6 text-lg">
            Every Saturday, from <strong>11:00 AM to 2:00 PM</strong>, our team gathers in front of 
            <strong>Penn Station, Manhattan</strong>. We stand with flags and placards to share the 
            good news of the Gospel with thousands of people passing through the city.
          </p>
          <div class="bg-slate-50 p-6 rounded-lg border border-slate-200 italic text-slate-600">
            "Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved."
            <br>
            <span class="font-bold not-italic text-red-600">— Acts 4:12</span>
          </div>
        </div>
        <div class="bg-slate-200 aspect-video rounded-xl flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest">
          [Photo of Penn Station Team]
        </div>
      </div>
    </section>

    <!-- LEADERSHIP SECTION -->
    <section class="bg-slate-50 py-16">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-black uppercase tracking-tight mb-12">Leadership</h2>
        <div class="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div class="w-32 h-32 bg-slate-200 rounded-full mx-auto mb-6 overflow-hidden">
             <!-- You can add an image here later -->
             <div class="w-full h-full flex items-center justify-center text-slate-400">Pastor</div>
          </div>
          <h3 class="text-2xl font-bold text-slate-900">Rev. Paul HeeBok Kim</h3>
          <p class="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Lead Missionary</p>
          <p class="text-slate-600 italic">
            Leading a multi-national team of volunteers to proclaim that Jesus is the only way to salvation.
          </p>
        </div>
      </div>
    </section>

    <!-- CALL TO ACTION -->
    <section class="py-20 text-center">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-black uppercase mb-6">Join The Team</h2>
        <p class="text-slate-600 mb-8 max-w-xl mx-auto">
          Whether you are a preacher, a musician, or simply want to hold a flag and pray, 
          there is a place for you in Manhattan.
        </p>
        <router-link to="/support" class="inline-block bg-red-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-red-700 transition shadow-lg">
          Support the Mission
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
// No special logic needed
</script>

<style scoped>
.about-page {
  animation: fadeIn 0.5s ease-in-out;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>