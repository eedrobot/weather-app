<template>
      <div class = "weather-forecast-result" v-if="weatherForecast.length">
        <div class = "container">
          <div class = "row">
            <h2 class = "weather-forecast-title text-center">{{ $t('forecast.fiveDays') }}</h2>
          </div>
          <div class = "row">
            <div class = "weather-forecast-items d-flex align-items-stretch justify-content-between col-12">
              <div v-for="(item, index) in weatherForecast" :key="index" class="forecast-item text-center col-2">
              <!-- <p>{{ getWeekday(item.dt_txt) }}</p> -->
              <p 
                :data-long="getWeekday(item.dt_txt, 'long')" 
                :data-short="getWeekday(item.dt_txt, 'short')" 
                class="weekday">
              </p>
              <p>{{ item.tempC }} C<sup>o</sup></p>
              <p><img v-if="item.iconSrc" :src="item.iconSrc" alt="weather icon" class = "weather-icons"></p>
              <p>{{ item.weather[0].description }}</p>
              <p>{{ item.wind.speed }} m/s</p>
            </div>
            </div>
          </div>

        </div>
      </div>

    
  </template>
  
  <script>
  import { defineComponent, computed } from 'vue';
  import { useWeatherData } from '@/store/index.js';
  import { weatherIcons } from '@/assets/utils/weatherIcons.js';
  import { useLanguageStore } from '@/store/language';
  
  export default defineComponent ({
    name: 'WeatherForecast',
    setup() {
      const languageStore = useLanguageStore();
      const storeWeather = useWeatherData();
      const temperature = computed(() => storeWeather.temperature);
      const weatherForecast = computed(() => {
        const info = storeWeather.weatherDataForecast;

        if (!info?.list) return [];

        const filteredForecast = [];
        const dates = new Set();

        for (const item of info.list) {
          const [date, hour] = item.dt_txt.split(' ');

          // оставляем только первое значение в 12:00 каждого дня
          if (!dates.has(date) && hour === '12:00:00') {
            dates.add(date);
            filteredForecast.push({
              ...item,
              tempC: Math.round(item.main.temp - 273.15), // сразу переводим в Цельсии
              iconSrc: weatherIcons[item.weather[0].main.toLowerCase()] || ""
            });
          }
        }

        return filteredForecast.slice(0, 5); // максимум 5 дней
      });


      function getWeekday(dt_txt, length = 'long') {
          const day = new Date(dt_txt).toLocaleDateString(languageStore.currentLang, { weekday: length });
          
          // для short убираем точки и сокращаем до 3 символов
          if (length === 'short') {
            return capitalize(day.replace('.', '').slice(0, 3));
          }
          
          return capitalize(day);
      }

      function capitalize(str) {
      if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
      }
      
      return {
        languageStore,
        storeWeather,
        temperature,
        weatherForecast,
        getWeekday
      }
    }
  
  })
  </script>
  
  <!-- Add "scoped" attribute to limit CSS to this component only -->
  <style scoped>
  .weather-forecast-result {
    margin-top: 30px;
  }
  .weather-forecast-title {
    font-size: 32px;
    font-weight: 700;
    color: #243c5a;
    margin-bottom: 30px;
  }
  .weather-forecast-items {
      box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
      background-color: rgba(255, 255, 255, 0.5);
      border-radius: 0 16px 0 16px;
      padding: 20px;
      margin-bottom: 30px;
  }
  .forecast-item {
    background-color: #f0f0f0;
    border-radius: 16px;
    padding: 20px;
    color:#333;
    border: 1px solid rgba(128, 128, 128, 0.3);
  }
  .forecast-item p:first-child {
    font-weight: 700;
  }
  .weekday::before {
    content: attr(data-long);
  }
  .weather-icons {
    width: 50%;
    height: auto;
  }

@media (max-width: 575.98px) {
  .weekday::before {
    content: attr(data-short);
  }
}

  @media (max-width: 767.98px) {
    .forecast-item {
      padding: 3px;
      font-size: 10px;
    }
    .forecast-item p {
      word-break: break-word;
    }
    .weather-forecast-title{
      font-size: 1.5rem;
    }
  }
  @media (max-width: 1199.98px) {
    .forecast-item {
      padding: 10px;
    }
  }
  

  </style>
  