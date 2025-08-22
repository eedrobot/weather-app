import axios from "axios";
import { useLanguageStore } from "@/store/language.js";

const API_KEY = 'b1cfdf0955c0e0b648c749a4591cc92a';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const BASE_URL_FORECAST = 'https://api.openweathermap.org/data/2.5/forecast';

export function getWeatherDataFromApi(city) {
    const languageStore = useLanguageStore();
    const lang = languageStore.currentLang;
    return axios.get(`${BASE_URL}?q=${city}&appid=${API_KEY}&lang=${lang}`);
}

export function getWeatherDataFromApiForecast(city) {
    const languageStore = useLanguageStore();
    const lang = languageStore.currentLang;
    return axios.get(`${BASE_URL_FORECAST}?q=${city}&appid=${API_KEY}&lang=${lang}`);
}