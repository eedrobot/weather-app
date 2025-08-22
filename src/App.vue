<template>
    <Header />
    <router-view></router-view>
  <Footer />
</template>

<script>
import { defineComponent} from 'vue';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';

export default defineComponent ({
  name: 'App',
  components: {
    Header,
    Footer
  }
})
</script>

<style>

</style>
