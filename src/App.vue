<template>
  <div class="min-h-screen bg-white flex flex-col">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/Header.vue';
import Footer from './components/footer.vue';
</script>