<script setup>
import { ref } from "vue";

const emit = defineEmits(["koniec-planszy", "instrukcja-focus"]); //dodanie emitera eventu z klawiatury

const props = defineProps({
  ifButtonOnFocus: Boolean,
});
const stageParent = ref(null);
</script>

<template>
  <div ref="stageParent" class="tlo" alt="plansza startu gry">
    <img class="tytul-picture" src="../assets/Tytul.png" />
    <img
      class="start my-button"
      @click="$emit('koniec-planszy')"
      @keydown.enter="$emit('instrukcja-focus')"
      aria-label="Gra edukacyjna - uruchom grę"
      src="../assets/przycisk_start.png"
      tabindex="0"
    />
  </div>
</template>

<style scoped>
.tlo {
  background-image: url("../assets/tlo.png");
  background-size: 1920px 1080px;
  height: 1080px;
  width: 1920px;
  top: 0px;
  left: 0px;
  position: absolute;
}

.tytul-picture {
  position: absolute;
  top: 231px;
  left: 634px;
}

.start {
  position: absolute;
  top: 723px;
  left: 765px;
  overflow: visible;
}

.start:focus {
  outline: 5px solid #000000;
  outline-offset: 10px;
}
</style>
