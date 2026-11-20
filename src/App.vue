<template>
  <div class="min-h-screen bg-white flex flex-col">
    <Header />
    <main>
      <router-view />
      <canada-map />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/Header.vue';
import Footer from './components/footer.vue';

</script>