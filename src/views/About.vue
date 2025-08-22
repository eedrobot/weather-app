<template>
  <div class = "wrapper">
    <div class = "container">
    <div class = "row">
      <div class="about" v-html="$t('about.about_txt')"></div>
    </div>
  </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue';
import { useLanguageStore } from '@/store/language';

export default defineComponent ({
  name: 'About',
  setup() {
    const languageStore = useLanguageStore();

    return {
      languageStore
    }
  }

})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.about {
  padding: 30px 0;
}

</style>
