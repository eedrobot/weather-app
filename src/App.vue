<template>
    <Header />
    <div class = "wrapper">
        <transition name="slide" mode="out-in">
          <router-view :key="$route.fullPath"></router-view>
      </transition>
    </div>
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
 /* Общий контейнер, чтобы анимация работала правильно */
.slide-enter-active,
.slide-leave-active {
  position: absolute; /* чтобы они не наслаивались */
  width: 100%;
  transition: transform 0.4s ease;
}

.slide-enter-from {
  transform: translateX(100%); /* новая страница приходит справа */
}
.slide-enter-to {
  transform: translateX(0);
}

.slide-leave-from {
  transform: translateX(0);
}
.slide-leave-to {
  transform: translateX(-100%); /* старая страница уходит влево */
}

/* Для предотвращения сжатия контейнера */
#app {
  position: relative;
  overflow: hidden;
}
  

</style>
