import { defineStore } from 'pinia';
import { getWeatherDataFromApi } from '@/api/index.js';
import { getWeatherDataFromApiForecast } from '@/api/index.js';

export const useWeatherData = defineStore('weather', {
    state: () => ({
        city: '',
        weatherData: null,
        weatherDataForecast: null,
        errorKey: '',
        isLoading: false
    }),
    getters: {
      temperature: (state) => {
        if (state.weatherData && state.weatherData.main) {
          return Number((state.weatherData.main.temp - 273.15).toFixed(1));
        }
        return null;
      }
    },
    actions: {
        async getWeatherData(city) {
          if (!city || city.trim() === '') {
            this.errorKey = 'error.empty';
            this.weatherData = null;
            this.weatherDataForecast = null;
            this.city = '';
            return;
          }
            try {
                this.isLoading = true;
                const [response, responseForecast] = await Promise.all([
                  getWeatherDataFromApi(city),
                  getWeatherDataFromApiForecast(city)
                ]);
            
                this.weatherData = response.data;
                this.weatherDataForecast = responseForecast.data;
                this.city = city;
                this.errorKey = '';
            
                console.log(this.weatherData);
                console.log(this.weatherDataForecast);
            
              } catch (error) {
                const status = error.response?.status; 
                console.log(status);

               if (status === 404) {
                    this.errorKey = 'error.notFound';
                } else {
                    this.errorKey = 'error.general';
                }

                this.weatherData = null;
                this.weatherDataForecast = null;
                this.city = '';
              } finally {
                this.isLoading = false;
              }
        }
    }
});