<template>
  <div class="header-lang">
    <div class="current-lang" @click="toggle">{{ currentLang.toUpperCase() }}</div>

    <transition name="slide">
      <ul v-if="show" class="lang-menu">
        <li v-for="code in languageCodes" :key="code" @click="changeLanguage(code)">
          {{ code.toUpperCase() }}
        </li>
      </ul>
    </transition>
  </div>
</template>

<script>
import { defineComponent, ref, computed } from 'vue';
import { useLanguageStore } from '@/store/language';
import { useWeatherData } from '@/store/index.js';

export default defineComponent({
  name: 'Lang',
  setup() {
    const storeWeather = useWeatherData();
    const languageStore = useLanguageStore();

    const currentLang = computed({
      get: () => languageStore.currentLang,
      set: (value) => languageStore.setLanguage(value),
    });

    const show = ref(false);

    const toggle = () => {
      show.value = !show.value;
    };

    // безопасный массив языков
    const languageCodes = computed(() =>
      languageStore.messages ? Object.keys(languageStore.messages) : []
    );

    const changeLanguage = (code) => {
      currentLang.value = code;
      show.value = false;

      if (storeWeather.city) {
        const prevLoader = storeWeather.isLoading;
        storeWeather.isLoading = false;
        storeWeather.getWeatherData(storeWeather.city);
        storeWeather.isLoading = prevLoader;
      }
    };

    return {
      currentLang,
      show,
      toggle,
      languageCodes,
      changeLanguage,
    };
  },
});
</script>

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
  overflow: hidden;
}

.lang-menu li {
  padding: 5px 30px;
}
.lang-menu li:hover {
  background-color: #2e4b6e;
  border-radius: 0 16px 0 16px;
}

@media (max-width: 991.98px) {
    .lang-menu {
      right: 0;
      left: auto;
      border-radius: 16px 0 16px 0;
    }
  }

/* Плавная анимация slide */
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
</style>
