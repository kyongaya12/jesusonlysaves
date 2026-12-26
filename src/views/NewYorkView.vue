
<template>
  <div class="min-h-screen bg-gray-50">
      <!-- 1. Match the heights: h-[500px] on both section and image -->
<section class="relative h-[500px] flex  justify-center text-white items-center bg-gradient-to-b from-blue-950 via-indigo-950 to-slate-950">
  
  <!-- 2. Image uses the same height -->
  <img 
    src="/src/assets/images/ny-manhattan-team.jpg" 
    alt="NYC Streets" 
    class="absolute inset-0 w-full h-[500px] object-cover object-[50%_80%] brightness-50" 
  />

  <!-- 3. Text container -->
  <div class="relative z-10 text-center px-4">
    <h2 class="text-4xl md:text-6xl font-bold mb-6">Proclaiming Jesus in the Heart of NYC</h2>
    <!-- <button @click="joinUs" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition shadow-lg">
      Join Our Next March
    </button> -->
  </div>
</section>

<main>

  <section class="bg-white py-16 px-6">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-bold text-center text-blue-900 mb-12">Why This Public Witness is Important</h2>
      
      <div class="grid gap-8 md:grid-cols-2">
        <div class="p-6 bg-blue-50 rounded-lg">
          <h3 class="font-bold text-blue-800 mb-2">Visibility of the Kingdom</h3>
          <p class="text-gray-700">In a city as fast-paced and secular as New York, the Gospel can often be pushed to the margins. By being physically present in the busiest hubs, you are declaring that Jesus is relevant to the city today.</p>
        </div>

        <div class="p-6 bg-blue-50 rounded-lg">
          <h3 class="font-bold text-blue-800 mb-2">Demonstrating Unity</h3>
          <p class="text-gray-700">The fact that your team is made up of different nationalities is a powerful testimony. It shows that the message of Jesus transcends cultural, linguistic, and national barriers.</p>
        </div>

        <div class="p-6 bg-blue-50 rounded-lg">
          <h3 class="font-bold text-blue-800 mb-2">The Power of Persistence</h3>
          <p class="text-gray-700">When you continue despite rain, snow, heat, or opposition, you demonstrate that your message is not a hobby—it is a conviction. This consistency commands respect.</p>
        </div>

        <div class="p-6 bg-blue-50 rounded-lg">
          <h3 class="font-bold text-blue-800 mb-2">Claiming Territory</h3>
          <p class="text-gray-700">By walking the streets, you are interceding for the people of New York, inviting them to consider their relationship with God in the midst of their daily routines.</p>
        </div>
      </div>
    </div>
  </section>
<section class="space-y-12 my-16 max-w-6xl mx-auto px-4">
  
  <!-- Section Header -->
  <div class="text-center max-w-3xl mx-auto mb-12">
    <span class="bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block shadow-sm mb-4">
      Meet Our Team
    </span>
    <h2 class="text-3xl sm:text-4xl font-black text-slate-950 uppercase tracking-tight italic">
      The Manhattan International Team
    </h2>
    <p class="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
      United by a single calling across different cultures and nations, our team stands together as a living testament to faith in action on the streets of New York City.
    </p>
  </div>

  <!-- Team Description Card -->
  <div class="bg-slate-50 border border-slate-200 p-8 sm:p-12 rounded-3xl shadow-sm text-slate-700 space-y-6 text-base sm:text-lg leading-relaxed">
    <p>
      Our Manhattan team is uniquely international, composed of believers from many nations who have left behind comfort to answer the call of the Gospel. Bound by a deep love for Jesus and a burden for the lost, they show up week after week, regardless of the circumstances or bad weather.
    </p>
    <p>
      Led by Rev. Paul Kim, the team stands faithfully through every season—whether rain, snow, freezing cold, or scorching heat. Even when part of the team is away on the 50-states proclamation tour, another group faithfully shows up every Saturday from 10 AM to 2 PM. You will always find them proclaiming the Gospel at Penn Station in New York, lifting high the only name that saves.
    </p>
  </div>

</section>

 <!-- MISSION GALLERY SECTION (4 Rows / 8 Images in 2 Columns) -->
  <section class="space-y-12 my-16 max-w-6xl mx-auto px-4">
    <div class="text-center space-y-2">
      <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Meet Our Team</h2>
    </div>       

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Row 1 -->
      <div class="w-full">
        <img src="/src/assets/images/manhattan-evangelism-team.jpg" alt="Mission 1" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/manhattan-evangelism-team2.jpg" alt="Mission 2" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>

      <!-- Row 2 -->
      <div class="w-full">
        <img src="/src/assets/images/manhattan-evangelism-team3.jpg" alt="Mission 3" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/street-evanglism1.jpg" alt="Mission 4" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>

      <!-- Row 3 -->
      <div class="w-full">
        <img src="/src/assets/images/street-evanglism1.jpg" alt="Mission 5" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/street-evanglism2.jpg" alt="Mission 6" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>

      <!-- Row 4 -->
      <div class="w-full">
        <img src="/src/assets/images/street-evanglism3.jpg" alt="Mission 7" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>
      <div class="w-full">
        <img src="/src/assets/images/jesus8.jpg" alt="Mission 8" class="w-full h-auto rounded-2xl shadow-sm object-cover aspect-video" />
      </div>
    </div>
  </section>




    <section class="max-w-6xl mx-auto p-6">
          <!-- Mission Section -->
    <section class="max-w-4xl mx-auto py-16 px-6 text-center">
      <h2 class="text-4xl font-semibold mb-6">Our Vision</h2>
      <p class="text-lg text-gray-700 mb-8 leading-relaxed">
        "For I am not ashamed of the gospel, because it is the power of God that brings salvation to everyone who believes." (Romans 1:16)
      </p>
      <p class="text-gray-600">
        We are a diverse team united by faith, marching every Saturday to declare that this land belongs to Jesus.
      </p>
    </section>
    <h2 class="text-3xl font-bold text-center mb-10">Our Ministry in Action</h2>
    
   <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    <!-- Video Card 1 -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="aspect-video">
       <iframe width="560" height="315" src="https://www.youtube.com/embed/6gvDjgtK9c4?si=bvPWjIliRWnqAOgA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
     
    </div>

    <!-- Video Card 2 -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="aspect-video">
      <iframe width="560" height="315" src="https://www.youtube.com/embed/koZanx-xamQ?si=QPtqSxeyX0ZWq5Yb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
     
    </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    <!-- Video Card 1 -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="aspect-video">
     <iframe width="560" height="315" src="https://www.youtube.com/embed/XMttGtHY340?si=vkLGk8AncAPJoNG4" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
     
    </div>

    <!-- Video Card 2 -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="aspect-video">
      <iframe width="560" height="315" src="https://www.youtube.com/embed/2meRyA2nPYs?si=AyWJbYhRGda43ypu" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
     
    </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">
    <!-- Video Card 1 -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="aspect-video">
<iframe width="560" height="315" src="https://www.youtube.com/embed/9PqaDkqKMFQ?si=lZHQ_zmRxFRsNnmb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
     
    </div>

    <!-- Video Card 2 -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="aspect-video">
   <iframe width="560" height="315" src="https://www.youtube.com/embed/2A7a6WqZfuY?si=6CFsqBEmkKPtKSRI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
     
    </div>
    </div>

  </section>


  
</main>
  
  </div>
</template>

<script setup>
const joinUs = () => {
  alert("Thank you for your interest! Please contact us at [Insert Email] to join the team.");
};

const galleryImages = [
  '/src/assets/images/jesus1.jpg',
  '/src/assets/images/jesus2.jpg',
  '/src/assets/images/jesus3.jpg',
  '/src/assets/images/jesus4.jpg',
  '/src/assets/images/jesus5.jpg',
  '/src/assets/images/jesus6.jpg'
];
</script>