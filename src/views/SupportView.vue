<script setup lang="ts">
import { ref } from 'vue'
import { Heart, ArrowLeft, DollarSign, CreditCard } from '@lucide/vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const amount = ref('50')
const customAmount = ref('')

const setAmount = (val: string) => {
  amount.value = val
  customAmount.value = ''
}

const handleDonate = (method: string) => {
  const finalAmount = customAmount.value || amount.value
  alert(`Redirecting to ${method} for $${finalAmount}...`)
  // In a real app, you would use:
  // window.location.href = `https://www.paypal.com/donate?amount=${finalAmount}&...`
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 py-12 px-6">
    <div class="max-w-2xl mx-auto">
      <button @click="router.push('/')" class="flex items-center gap-2 text-slate-500 hover:text-red-600 font-bold uppercase text-xs tracking-widest mb-8 transition-colors">
        <ArrowLeft :size="16" /> Back to Mission
      </button>

      <div class="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        <div class="bg-red-600 p-8 text-white text-center">
          <div class="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart :size="32" class="fill-current" />
          </div>
          <h1 class="text-3xl font-black uppercase tracking-tighter">Support the Mission</h1>
          <p class="text-red-100 mt-2">Your partnership fuels the Manhattan Proclamation</p>
        </div>

        <div class="p-8 space-y-8">
          <!-- Amount Selection -->
          <div>
            <label class="block text-sm font-black uppercase text-slate-500 mb-4 tracking-widest">Select Amount</label>
            <div class="grid grid-cols-3 gap-4">
              <button 
                v-for="val in ['25', '50', '100']" 
                :key="val"
                @click="setAmount(val)"
                :class="amount === val && !customAmount ? 'bg-red-600 text-white border-red-600' : 'bg-white text-slate-700 border-slate-200 hover:border-red-600'"
                class="py-4 rounded-xl border-2 font-black text-xl transition-all"
              >
                ${{ val }}
              </button>
            </div>
            
            <div class="mt-4 relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input 
                type="number" 
                v-model="customAmount"
                placeholder="Other Amount"
                class="w-full pl-8 pr-4 py-4 rounded-xl border-2 border-slate-200 focus:border-red-600 outline-none font-bold text-lg transition-all"
              />
            </div>
          </div>

          <!-- Payment Methods -->
          <div class="space-y-4">
            <label class="block text-sm font-black uppercase text-slate-500 tracking-widest">Choose Payment Method</label>
            
            <button 
              @click="handleDonate('PayPal')"
              class="w-full bg-[#0070ba] hover:bg-[#005ea6] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-900/10"
            >
              <span class="italic text-xl">PayPal</span>
            </button>

            <button 
              @click="handleDonate('CashApp')"
              class="w-full bg-[#00d632] hover:bg-[#00b32a] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-green-900/10"
            >
              <span class="text-xl font-black">$ Cash App</span>
            </button>
          </div>

          <p class="text-center text-xs text-slate-400 leading-relaxed">
            All contributions go directly toward mission materials, tracts, and outreach logistics in the 50 states.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>