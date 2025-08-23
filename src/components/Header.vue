<template>
  <header class = "header d-flex">
    <div class = "header-wrapper col-12 mt-auto">
      <div class = "container">
      <div class = "row">
        <div class = "header-container d-flex justify-content-between align-items-center col-12">
          <nav class = "mobile-nav-header d-block d-md-none col-1">
            <div class = "mobile-nav-toggle" @click = "toggle">
              <div class = "toggle-item"></div>
            </div>
            <transition name="slide">
              <ul class = "mobile-menu" name="slide" v-if = "!show">
                <li v-for = "page in pages" :key = "page.path">
                    <router-link :to = "page.path">{{ $t(page.title) }}</router-link>
                </li>
              </ul>
            </transition>
          </nav>
          <div class="logo-container text-center text-md-start col-6 ">
            <router-link :to = "pages[0].path" class = "d-flex align-items-center justify-content-center justify-content-md-start">
              <img src = "../assets/cloud-logo.png" alt="logo" class = "logo-img">
              <span>Mini Weather App</span>
            </router-link>
          </div>
          
          <div class = "header-right d-flex align-items-center justify-content-end col-1 col-md-6">
            <nav class = "nav-header d-none d-md-flex align-items-center col-10 col-md-7 col-xl-4">
              <ul class = "d-flex justify-content-end align-items-center col-12">
                <li v-for = "page in pages" :key = "page.path">
                  <router-link :to = "page.path">{{ $t(page.title) }}</router-link>
                </li>
              </ul>
          </nav>
          <Lang v-model = 'currentLang'/>
          </div>
        </div>
      </div>
    </div>
    </div>
  </header>
</template>

<script>
import { defineComponent, ref, computed} from 'vue';
import { useLanguageStore } from '@/store/language';
import { useWeatherData } from '@/store/index.js';
import Lang from './Lang.vue'

export default defineComponent ({
  name: 'Header',
  components: {
    Lang
  },
  setup() {
    const storeWeather = useWeatherData();

    const languageStore = useLanguageStore();

    const pages = [
      { title: 'pages.title.home', path: '/' },
      { title: 'pages.title.about', path: '/about' }
    ] 

    const currentLang = computed({
      get() {
        return languageStore.currentLang
      },
      set(value) {
        languageStore.setLanguage(value)
      }
    })

    const show = ref(true);

    const toggle = () =>{
      show.value =!show.value;
    }

    return {
      pages,
      currentLang,
      show,
      toggle,
      storeWeather
    }
  }

})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  header {
    background: #2e4b6e;
    color: white;
    height: 75px;
  }
  a {
    text-decoration:none;
    color: white;
    font-weight: 500;
  }
  ul {
    margin-bottom: 0;
  }
  .header-wrapper {
    background: #243c5a;
  }
  .header-container {
    height: 50px;
    font-size: 1.2rem;
  }
  .logo-container {
    font-size: 1.5rem;
    font-weight: bold;
  }
  .logo-img {
    width: 35px;
    height: auto;
    margin-right: 5px;
  }
  .nav-header ul li {
    margin-left: 20px;
  }
  .fa-cloud {
    margin-right: 10px;
  }

  .mobile-nav-header {
    position: relative;
    margin-right: 10px;
  }
  .mobile-nav-toggle {
    cursor: pointer;
    height: 12px;
  }
  .mobile-menu {
    position: absolute;
    left: 0;
    top: 31px;
    z-index: 100;
    color: white;
    box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
    background: #243c5a;
    border-radius: 0 16px 0 16px;
  }
  .mobile-menu li {
    width: 130px;
    padding: 5px 30px;
  }
  .mobile-menu li:hover {
    background-color: #2e4b6e;
    border-radius: 0 16px 0 16px;
  }
  .toggle-item {
    position: relative;
  }
  .toggle-item,
  .toggle-item:before,
  .toggle-item::after {
    width: 25px;
    height: 2px;
    border-radius: 2px;
    background: white;
  }
  .toggle-item:before,
  .toggle-item:after {
    content: "";
    display: block;
    position: absolute;
  }
  .toggle-item:before {
    top: 6px;
  }
  .toggle-item:after {
    top: 12px;
  }

  /* Анимация slide */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.2s ease, opacity 0.1s ease;
}
.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  transform: translateY(-10px);
  opacity: 0;
}
.slide-enter-to,
.slide-leave-from {
  max-height: 500px; /* или auto с JS, но здесь ограничим вручную */
  transform: translateY(0);
  opacity: 1;
}

  @media (max-width: 767.98px) {
    .logo-container,
    .header-container {
      font-size: 0.9rem;
    }
    .logo-img {
      width: 25px;
    }
  }


</style>
