<template>
      <div class = "weather-result">
        <div class = "container">
          <div class = "row align-items-start justify-content-around">
            <div class = "weather-info col-6">
              <div class = "weather-info-wrapper col-12 col-sm-10 col-lg-6">
                <div class = "weather-location">
                <span>{{ weather?.sys.country}} - {{ weather?.name }}</span>
                </div>
                <div class = "weather-temperature">
                  <span>{{ temperature }} C<sup>o</sup></span>
                </div>
                <div class = "weather-cloudly">
                  <span>{{ weather?.weather[0].description }}</span>
                </div>
                <div class = "weather-wind">
                  <span>{{ weather?.wind.speed }} m/s </span>
                </div>
                </div>
          </div>
          <div class = "weather-img col-6">
            <div class = "img-container">
              <img v-if="iconSrc" :src="iconSrc" alt="weather icon" class = "weather-icons">
            </div>
          </div>
        </div>
      </div>
    </div>
    
  </template>
  
  <script>
  import { defineComponent, computed} from 'vue';
  import { weatherIcons } from '@/assets/utils/weatherIcons.js';
  import { useWeatherData } from '@/store/index.js';
  
  export default defineComponent ({
    name: 'WeatherCurrent',
    setup() {
      const storeWeather = useWeatherData();
      const temperature = computed(() => storeWeather.temperature);
      const weather = computed(() => storeWeather.weatherData);
      const iconName = computed(() => {
        const main = weather.value?.weather?.[0]?.main || '';
        return main.toLowerCase(); 
      });

      const iconSrc = computed(() => weatherIcons[iconName.value] || "");
      console.log(iconName);
      console.log(iconSrc);
      
      return {
        storeWeather,
        temperature,
        weather,
        weatherIcons,
        iconSrc,
       iconName
      }
    }
  
  })
  </script>
  
  <!-- Add "scoped" attribute to limit CSS to this component only -->
  <style scoped>
  .weather-info-wrapper{
    margin:0 auto;
  }
  .weather-info-wrapper>div{
    margin: 10px 0;
  }
  .weather-cloudly,
  .weather-wind {
    font-size: 1.5rem;
  }
  .weather-result {
    font-size: 32px;
    font-weight: 700;
    color: #243c5a;
  }
  .img-container {
    margin: 15px auto;
    background: rgba(255, 255, 255);
    padding: 20px;
    max-width: 120px;
    border-radius: 20px;
    box-shadow: 0 0 8px rgba(0, 0, 0, 0.25);
  }

  .weather-icons {
    width: 100%;
    height: auto;
  }

  @media (max-width: 767.98px) {
    .weather-info-wrapper,
    .weather-cloudly,
    .weather-wind {
      font-size: 1.5rem;
    }
    .weather-info-wrapper {
      margin-left: 10px;
    }
    .weather-location,
    .weather-temperature {
      font-size: 1.5rem;
    }
    .weather-cloudly,
    .weather-wind {
      font-size: 1rem;
    }
  }


  </style>
  