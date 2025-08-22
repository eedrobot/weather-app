import { defineStore } from 'pinia';
import i18n from '@/lang/index.js'; // ← импортируй i18n

export const useLanguageStore = defineStore('language', {
    state: () => ({
      currentLang: localStorage.getItem('lang') || i18n.global.locale.value || 'ru', 
      messages: {}
    }),
    actions: {
      setLanguage(lang) {
        this.currentLang = lang;
        i18n.global.locale.value = lang;
        localStorage.setItem('lang', lang);
      },
      setMessages(messages) {
        this.messages = messages;
      }
    }
}); 