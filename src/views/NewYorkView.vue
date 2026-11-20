
<template>
  <div class="min-h-screen bg-gray-50">
      <!-- 1. Match the heights: h-[500px] on both section and image -->
<section class="relative h-[500px] flex items-end justify-center text-white pb-12">
  
  <!-- 2. Image uses the same height -->
  <img 
    src="/src/assets/images/proclamation-nyc.jpeg" 
    alt="NYC Streets" 
    class="absolute inset-0 w-full h-[500px] object-cover object-[50%_80%] brightness-50" 
  />

  <!-- 3. Text container -->
  <div class="relative z-10 text-center px-4">
    <h2 class="text-4xl md:text-6xl font-bold mb-6">Proclaiming Jesus in the Heart of NYC</h2>
    <button @click="joinUs" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition shadow-lg">
      Join Our Next March
    </button>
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
    
    <!-- Grid Container: 2 columns, gap for spacing -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
      <!-- Loop through the array of image paths -->
          <div v-for="(image, index) in galleryImages" :key="index" class="h-[300px] md:h-[450px] overflow-hidden rounded-xl shadow-lg">
        <img 
          :src="image" 
          :alt="'Ministry photo ' + (index + 1)" 
          class="w-full h-full object-cover"
        />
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