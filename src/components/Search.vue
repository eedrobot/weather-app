<template>
      <div class = "weather-search">
        <div class = "container">
          <div class = "row">
            <div class = "weather-date-search">
              {{ currentDate() }}
            </div>
          </div>
          <div class = "row justify-content-center">
            <input v-model.trim = "city" @keyup.enter="searchCity" type = "search" id = "city" :placeholder = "$t('search')" class = "col-10 col-lg-6">
          </div>
          <div class = row>
              <p v-if="storeWeather.errorKey" class="error-message col-10 col-lg-6">{{ $t(storeWeather.errorKey) }}</p>
          </div>
        </div>
      </div>
    
  </template>
  
  <script>
  import { defineComponent, ref } from 'vue'; 
  import { useWeatherData } from '@/store/index.js';
  import { useLanguageStore } from '@/store/language';

  
  export default defineComponent ({
    name: 'Search',
    setup() {
      const languageStore = useLanguageStore();

      const city = ref('');
      const errorKey = ref('');
      const storeWeather = useWeatherData();

      async function searchCity() {
        await storeWeather.getWeatherData(city.value);
        city.value = '';
      }

    
    function currentDate () {
      let d = new Date();
      const formatted = d.toLocaleDateString(languageStore.currentLang, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
       });
       return formatted
        .split(' ')
        .map((word) => {
        // Чтобы не трогать числа и "г." / "р." / "года"
        if (isNaN(word) && !/^\d+$/.test(word) && word.length > 2) {
            return word.charAt(0).toUpperCase() + word.slice(1);
        }
        return word;
        })
        .join(' ');
    }
      
      return {
        languageStore,
        storeWeather,
        city,
        searchCity,
        errorKey,
        currentDate
      }
    }
  
  })
  </script>
  
  <!-- Add "scoped" attribute to limit CSS to this component only -->
  <style scoped>
  
    #city {
      margin: 30px 0;
      height: 50px;
      box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
      background-color: rgba(255, 255, 255, 0.5);
      border-radius: 0 16px 0 16px;
    }
    #city:focus {
      box-shadow: 0 0 16px rgba(0, 0, 0, 0.25);
      background-color: rgba(255, 255, 255, 0.75);
      border-radius: 16px 0 16px 0;
    }
    .weather-date-search {
      margin-top: 30px;
      text-align: center;
      font-size: 20px;
      font-weight: 300;
    }
    .error-message {
    margin: 0 auto;
    color: red;
  }


  </style>
  