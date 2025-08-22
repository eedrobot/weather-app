import { createI18n } from 'vue-i18n';

import en from './locales/en.json';
import ru from './locales/ru.json';
import uk from './locales/uk.json';

export const messages = {
  en,
  ru,
  uk
};

const savedLang = localStorage.getItem('lang') || 'ru'; 

const i18n = createI18n({
  legacy: false,
  locale: savedLang,
  fallbackLocale: 'en',
  messages,
  globalInjection: true
});

export default i18n;