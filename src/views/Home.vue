<template>
  <div class = "wrapper-weather" :class="store.temperature !== null 
             ? (store.temperature > 16 ? 'warm' : 'cold') 
             : ''">

    <Search />
    <Loader :isLoading = "store.isLoading"/>

    <transition name="fade-down">
      <WeatherCurrent v-if="weather" />
    </transition>

    <transition name="fade-down">
      <WeatherForecast v-if="weatherForecast.length" />
    </transition>

  </div>
  
</template>

<script>
import { defineComponent, computed } from 'vue';
import { useWeatherData } from '@/store/index.js'
import Search from '@/components/Search.vue'
import WeatherCurrent from '@/components/WeatherCurrent.vue'
import WeatherForecast from '@/components/WeatherForecast.vue'
import Loader from '@/components/Loader.vue'
import { useLanguageStore } from '@/store/language'


export default defineComponent ({
  name: 'Home',
  components: {
    Search,
    WeatherCurrent,
    WeatherForecast,
    Loader
  },
  setup() {
    const languageStore = useLanguageStore();
    const store = useWeatherData();
    const weather = computed(() => store.weatherData);
    const weatherForecast = computed(() => {
    const info = store.weatherDataForecast;

      if(!info || !info.list) {
        return [];
      }

      let filteredForecast = [];
      const dates = new Set();

      for (const item of info.list) {
        const date = item.dt_txt.split(' ')[0];
        const hour = item.dt_txt.split(' ')[1];

        if (!dates.has(date) && hour === '12:00:00') {
            dates.add(date);
            filteredForecast.push(item);
          }
      }

    return filteredForecast.slice(0, 5);
    });

    return {
      store,
      languageStore,
      weather,
      weatherForecast
    }
  }

})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  .wrapper-weather.cold {
    background: url('../assets/bg-cold.jpg') no-repeat center center;
    background-size: cover;
    transition: background 0.4s ease;
    animation: bgChange 0.2s ease-in-out forwards;
  }
  .wrapper-weather.warm {
    background: url('../assets/bg-warm.jpg') no-repeat center center;
    background-size: cover;
    transition: background 0.4s ease;
    animation: bgChange 0.2s ease-in-out forwards;
  }

  @keyframes bgChange {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

  /* Анимация появления данных с API */
.fade-down-enter-active,
.fade-down-leave-active {
  transition: all 0.4s ease;
}

.fade-down-enter-from,
.fade-down-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.fade-down-enter-to,
.fade-down-leave-from {
  opacity: 1;
  transform: translateY(0);
}


</style>
