<script setup>
const oneTime = 'https://buy.stripe.com/eVqfZa979cos92E6jZdEs0j'
const monthly = [
  { amount: 25,  link: 'https://buy.stripe.com/28EcMYdnpcos5Qs8s7dEs0k' },
  { amount: 50,  link: 'https://buy.stripe.com/28E00cfvx0FK4Mo9wbdEs0n' },
  { amount: 100, link: 'https://buy.stripe.com/bJe5kw6Z1ewAa6I6jZdEs0m' },
]
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-20 max-w-5xl mx-auto p-6">
    <!-- Left Column: Mission / Info -->
    <div class="space-y-4">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
        JesusOnlySaves
      </span>
      <h2 class="text-3xl font-bold text-slate-900">Support Our Mission</h2>
      <p class="text-slate-600 leading-relaxed">
        Powered by the Holy Spirit, TalithaKoum Mission Church reaches from NY to all 50 states through street evangelism, dynamic worship, and care for the homeless. Your support helps us proclaim Jesus as the only Savior.
      </p>
    </div>

    <!-- Right Column: Giving Options -->
    <div class="space-y-4">
      <!-- Give Once Button - Made more prominent -->
      <a :href="oneTime" class="block rounded-2xl bg-white border-2 border-indigo-500 p-6 shadow-sm transition-all duration-200 hover:bg-indigo-50 hover:border-indigo-600 hover:shadow-md group">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Give once</p>
            <p class="text-sm text-slate-600 mt-1">Any amount you choose.</p>
          </div>
          <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            →
          </span>
        </div>
      </a>

      <!-- Give Monthly Card -->
      <div class="rounded-2xl bg-indigo-600 p-6 text-white shadow-lg">
        <p class="text-2xl font-bold">Give monthly</p>
        <p class="mb-4 text-sm text-indigo-100">Pick an amount. Cancel anytime.</p>
        <div class="grid grid-cols-3 gap-3">
          <a
            v-for="m in monthly"
            :key="m.amount"
            :href="m.link"
            class="rounded-xl bg-white text-slate-900 py-3 text-center font-bold shadow-sm transition-all duration-200 hover:bg-blue-600 hover:text-white active:bg-blue-700 active:text-white"
          >
            ${{ m.amount }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>