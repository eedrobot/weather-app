import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { createPinia } from 'pinia';
import i18n, { messages } from './lang/index.js';

import { useLanguageStore } from '@/store/language';

import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/css/main.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(i18n);

const languageStore = useLanguageStore();
languageStore.setMessages(messages);

app.mount('#app');