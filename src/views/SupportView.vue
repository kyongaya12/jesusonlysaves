<!-- 
  Note: This is a single-file representation. 
  In a real Vue project, you would split this into components.
-->
<script setup>
import { ref, computed } from 'vue';

// State
const frequency = ref('monthly'); // 'once' or 'monthly'
const selectedAmount = ref(25);
const customAmount = ref('');
const donor = ref({
  firstName: '',
  lastName: '',
  email: ''
});

const amounts = [10, 25, 50, 100];

// Computed
const finalAmount = computed(() => {
  return customAmount.value ? parseFloat(customAmount.value) : selectedAmount.value;
});

// Methods
const selectAmount = (amt) => {
  selectedAmount.value = amt;
  customAmount.value = '';
};

const handleDonate = (method) => {
  // Get the amount from either the custom input or the preset buttons
  const finalAmount = customAmount.value || amount.value;
  
  if (!finalAmount || finalAmount <= 0) {
    alert("Please select or enter an amount");
    return;
  }

  if (method === 'PayPal') {
    // REPLACE 'YOUR_PAYPAL_EMAIL' with your actual PayPal email or Merchant ID
    // For monthly, you usually need a specific 'hosted_button_id' from PayPal
    const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=kyongaya@yahoo.com&amount=${finalAmount}&currency_code=USD&item_name=Mission+Donation`;
    window.location.href = paypalUrl;
  } 
  
  else if (method === 'CashApp') {
    // REPLACE '$YourCashtag' with your actual Cash App name
    // Note: Cash App links don't always support auto-filling the amount via URL on all devices,
    // but this will open your profile.
    const cashAppUrl = `https://cash.app/$YourCashtag/${finalAmount}`;
    window.location.href = cashAppUrl;
  }
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
      
      <!-- Header -->
      <div class="bg-indigo-600 p-8 text-center text-white">
        <h1 class="text-3xl font-bold">Support Our Mission</h1>
        <p class="mt-2 opacity-90">Your contribution makes a real difference in the community.</p>
      </div>

      <div class="p-8">
        <!-- Frequency Toggle -->
        <div class="flex justify-center mb-8">
          <div class="inline-flex p-1 bg-gray-100 rounded-lg">
            <button 
              @click="frequency = 'once'"
              :class="frequency === 'once' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'"
              class="px-6 py-2 rounded-md text-sm font-medium transition-all"
            >
              One-time
            </button>
            <button 
              @click="frequency = 'monthly'"
              :class="frequency === 'monthly' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'"
              class="px-6 py-2 rounded-md text-sm font-medium transition-all"
            >
              Monthly
            </button>
          </div>
        </div>

        <!-- Amount Selection -->
        <div class="grid grid-cols-2 gap-4 mb-6">
          <button 
            v-for="amt in amounts" 
            :key="amt"
            @click="selectAmount(amt)"
            :class="selectedAmount === amt && !customAmount ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600'"
            class="py-4 border-2 rounded-xl text-xl font-bold hover:border-indigo-400 transition-colors"
          >
            ${{ amt }}
          </button>
        </div>

        <!-- Custom Amount -->
        <div class="relative mb-8">
          <span class="absolute left-4 top-3 text-gray-400 text-lg">$</span>
          <input 
            type="number" 
            v-model="customAmount"
            placeholder="Custom Amount"
            class="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
          />
        </div>

        <!-- Donor Info -->
        <div class="space-y-4 mb-8">
          <div class="grid grid-cols-2 gap-4">
            <input 
              v-model="donor.firstName"
              type="text" 
              placeholder="First Name" 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input 
              v-model="donor.lastName"
              type="text" 
              placeholder="Last Name" 
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <input 
            v-model="donor.email"
            type="email" 
            placeholder="Email Address" 
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <!-- Submit Button -->
        <button 
          @click="handleSubmit"
          class="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transform active:scale-[0.98] transition-all shadow-lg"
        >
          Donate ${{ finalAmount }} {{ frequency === 'monthly' ? '/ month' : '' }}
        </button>
        
        <p class="text-center text-xs text-gray-400 mt-6">
          Secure SSL Encrypted Payment. You can cancel your monthly donation at any time.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Chrome, Safari, Edge, Opera */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>