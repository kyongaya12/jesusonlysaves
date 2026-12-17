<template>
  <div class="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-3xl mx-auto">
      
      <!-- Form Card -->
      <div class="bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-200">
        
        <!-- Header Section -->
        <div class="bg-blue-900 py-10 px-8 text-center">
          <h1 class="text-4xl font-extrabold text-white tracking-tight">JesusOnlySaves</h1>
          <p class="text-blue-200 mt-2 text-lg">Contact our ministry team</p>
        </div>

        <div class="p-8 sm:p-12">
          <!-- Success Message -->
          <div v-if="submitted" class="text-center py-12 animate-bounce-short">
            <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 class="text-3xl font-bold text-slate-900">God Bless You</h2>
            <p class="text-slate-500 mt-3 text-lg">Your message has been sent to mission@jesusonlysaves.org</p>
            <button @click="submitted = false" class="mt-8 text-blue-900 font-bold hover:text-blue-700 transition underline decoration-2 underline-offset-4">
              Send another message
            </button>
          </div>

          <!-- Contact Form -->
          <form v-else @submit.prevent="handleSubmit" class="space-y-6">
            <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <!-- First Name -->
              <div>
                <label class="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                <input v-model="form.firstName" type="text" required 
                  class="block w-full px-4 py-4 rounded-xl border-slate-300 shadow-sm focus:ring-2 focus:ring-blue-900 focus:border-blue-900 border transition-all" 
                  placeholder="First Name" />
              </div>

              <!-- Last Name -->
              <div>
                <label class="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                <input v-model="form.lastName" type="text" required 
                  class="block w-full px-4 py-4 rounded-xl border-slate-300 shadow-sm focus:ring-2 focus:ring-blue-900 focus:border-blue-900 border transition-all" 
                  placeholder="Last Name" />
              </div>
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input v-model="form.email" type="email" required 
                class="block w-full px-4 py-4 rounded-xl border-slate-300 shadow-sm focus:ring-2 focus:ring-blue-900 focus:border-blue-900 border transition-all" 
                placeholder="your email address" />
            </div>

            <!-- Message -->
            <div>
              <label class="block text-sm font-bold text-slate-700 mb-2">Message</label>
              <textarea v-model="form.message" required rows="5"
                class="block w-full px-4 py-4 rounded-xl border-slate-300 shadow-sm focus:ring-2 focus:ring-blue-900 focus:border-blue-900 border resize-none transition-all" 
                placeholder="How can we help or pray for you?"></textarea>
            </div>

            <!-- Submit Button -->
            <div class="pt-4">
              <button type="submit" :disabled="loading" 
                class="w-full flex justify-center items-center py-5 px-4 border border-transparent rounded-2xl shadow-lg text-lg font-bold text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 transition-all active:scale-[0.98] disabled:opacity-50">
                <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{{ loading ? 'Sending...' : 'Submit Inquiry' }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Footer Info -->
      <div class="mt-12 text-center text-slate-500 text-sm">
        <p>© 2026 JesusOnlySaves. All rights reserved.</p>
        <p class="mt-2">
          Direct Email: 
          <a href="mailto:mission@jesusonlysaves.org" class="text-blue-900 font-bold hover:underline">
            mission@jesusonlysaves.org
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  message: ''
});

const loading = ref(false);
const submitted = ref(false);

const handleSubmit = async () => {
  loading.value = true;
  
  try {
    // 1. Go to Formspree.io, create a form for mission@jesusonlysaves.org
    // 2. Replace 'YOUR_FORMSPREE_ID' with the ID they give you
    const response = await fetch('https://formspree.io/f/mvkrqdgv', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        message: form.message,
        _subject: "New Contact from JesusOnlySaves Website"
      })
    });

    if (response.ok) {
      submitted.value = true;
      // Reset form fields
      form.firstName = '';
      form.lastName = '';
      form.email = '';
      form.message = '';
    } else {
      alert("Oops! There was a problem submitting your form");
    }
  } catch (error) {
    alert("Error: Could not connect to the server.");
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.animate-bounce-short {
  animation: bounce 1s ease-in-out 1;
}
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
</style>