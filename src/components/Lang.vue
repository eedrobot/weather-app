<template>
   <div class = "header-lang">
    <div class = "current-lang" @click = "toggle">{{ languageStore.currentLang.toUpperCase() }}</div>
        <transition name="slide">
            <ul class = "lang-menu" v-show = "!show">
                <li @click = "changeLanguage(lang.code)" v-for = "code in Object.keys(availableLanguages)" :key = "code">{{ code.toUpperCase() }}</li>
            </ul>
        </transition>
   </div>
</template>
  
  <script>
  import { defineComponent, ref, computed} from 'vue';
  import { useLanguageStore } from '@/store/language';
  import { useWeatherData } from '@/store/index.js';
  
  export default defineComponent ({
    name: 'Lang',
    setup() {
      const storeWeather = useWeatherData();

      const languageStore = useLanguageStore();
  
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

      const availableLanguages = computed(() => languageStore.messages); 

      const changeLanguage = (code) => {
        currentLang.value = code; // изменяем язык в store
        show.value = false;       // прячем меню после выбора
        if (storeWeather.city) {
          const prevLoader = storeWeather.isLoading;
          storeWeather.isLoading = false;
          storeWeather.getWeatherData(storeWeather.city);

          storeWeather.isLoading = prevLoader; 
        }
      };
  
  
      return {
        languageStore,
        storeWeather,
        currentLang,
        availableLanguages,
        changeLanguage,
        show,
        toggle
      }
    }
  
  })
  </script>
  
  <!-- Add "scoped" attribute to limit CSS to this component only -->
  <style scoped>
    .header-lang {
        position: relative;
        margin-left: 20px;
        cursor: pointer;
    }
  .lang-menu {
    position: absolute;
    left: 0;
    top: 31px;
    z-index: 100;
    color: white;
    box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
    background: #243c5a;
    border-radius: 0 16px 0 16px;
  }
  .lang-menu li {
    padding: 5px 30px;
  }
  .lang-menu li:hover {
    background-color: #2e4b6e;
    border-radius: 0 16px 0 16px;
  }
  
    /* Анимация slide */
  .slide-enter-active,
  .slide-leave-active {
    transition: all 0.3s ease;
  }
  .slide-enter-from,
  .slide-leave-to {
    max-height: 0;
    transform: translateY(-10px);
  }
  .slide-enter-to,
  .slide-leave-from {
    max-height: 500px; /* или auto с JS, но здесь ограничим вручную */
    transform: translateY(0);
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

    @media (max-width: 991.98px) {
        .lang-menu {
            left: -60px;
            border-radius: 16px 0 16px 0;
        }
    }
  
  
  </style>
  