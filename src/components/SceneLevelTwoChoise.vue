<script setup>
import { ref, onMounted } from "vue";
defineEmits([
  "wybor-levelu1",
  "wybor-levelu1-focus",
  "wybor-levelu2",
  "wybor-levelu2-focus",
]);

const props = defineProps({
  ifButtonOnFocusLevelTwo: Boolean,
});

onMounted(() => {
  const elementToFocus = document.querySelector(".level-one-button");
  if (elementToFocus && props.ifButtonOnFocusLevelTwo === true) {
    elementToFocus.focus();
  }
});
</script>

<template>
  <div
    class="tlo-level2"
    role="img"
    alt="tło"
    aria-label="plansza wyboru poziomu"
  >
    <h1 class="sr-only">Wybór poziomu</h1>
  </div>
  <img
    src="../assets/poziom1.png"
    class="level-one-button my-button"
    @click="$emit('wybor-levelu1')"
    @keydown.enter="$emit('wybor-levelu1-focus')"
    role="button"
    tabindex="0"
    aria-label="Przycisk - wybierz poziom jeden"
  />

  <img
    src="../assets/poziom2.png"
    class="level-two-button my-button"
    @click="$emit('wybor-levelu2')"
    @keydown.enter="$emit('wybor-levelu2-focus')"
    role="button"
    tabindex="0"
    aria-label="Przycisk - wybierz poziom dwa"
  />
</template>

<style scoped>
.tlo-level2 {
  background-image: url("../assets/tlo.png");
  background-size: 1920px 1080px;
  height: 1080px;
  width: 1920px;
  top: 0px;
  left: 0px;
  position: absolute;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.level-one-button {
  width: 421px;
  height: 169px;
  background-size: 421px 169px;
  /* border: 4px solid rgb(0, 0, 0); */
  overflow: visible;
  position: absolute;
  left: 327px;
  top: 439px;
}

.level-one-button:hover {
  cursor: pointer;
}

.level-one-button:focus {
  outline: 5px solid #000000;
  outline-offset: 10px;
}

.level-two-button {
  width: 421px;
  height: 169px;
  background-size: 421px 169px;
  /* border: 4px solid rgb(0, 0, 0); */
  overflow: visible;
  position: absolute;
  left: 1137px;
  top: 439px;
}

.level-two-button:hover {
  cursor: pointer;
}

.level-two-button:focus {
  outline: 5px solid #000000;
  outline-offset: 10px;
}
</style>
