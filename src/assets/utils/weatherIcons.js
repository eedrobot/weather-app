// src/assets/utils/weatherIcons.js

// process.env.BASE_URL автоматически учитывает publicPath из vue.config.js
export const weatherIcons = {
  clear: process.env.BASE_URL + 'icons/icon-sun.png',
  clouds: process.env.BASE_URL + 'icons/icon-cloudy-1.png',
  rain: process.env.BASE_URL + 'icons/icon-rainy.png',
  drizzle: process.env.BASE_URL + 'icons/icon-drizzle.png',
  thunderstorm: process.env.BASE_URL + 'icons/icon-storm.png',
  snow: process.env.BASE_URL + 'icons/icon-snowy.png',
  mist: process.env.BASE_URL + 'icons/icon-smog.png',
  smoke: process.env.BASE_URL + 'icons/icon-smog.png',
  haze: process.env.BASE_URL + 'icons/icon-smog.png',
  dust: process.env.BASE_URL + 'icons/icon-smog.png',
  fog: process.env.BASE_URL + 'icons/icon-fog.png',
  sand: process.env.BASE_URL + 'icons/icon-smog.png',
  ash: process.env.BASE_URL + 'icons/icon-smog.png',
  squall: process.env.BASE_URL + 'icons/icon-wind.png',
  tornado: process.env.BASE_URL + 'icons/icon-tornado.png'
};
