<template>
  <footer>
    <div class = "container">
      <div class = "row">
        <div class = "footer-content text-center">
          2025 Mini Weather App
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import { defineComponent} from 'vue';


export default defineComponent ({
  name: 'Footer',
  setup() {


    return {

    }
  }

})
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  footer {
    background: #2e4b6e;
    color: white;
    padding: 10px 0;
  }

</style>
