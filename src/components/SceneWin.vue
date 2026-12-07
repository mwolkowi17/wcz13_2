<script setup>
import { ref, onMounted, useTemplateRef } from "vue";

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  ifButtonOnFocusSceneWin: Boolean,
});

const infoWin = useTemplateRef("info-win2");

defineEmits([
  "jeszcze-raz",
  "jeszcze-raz-focus",
  "koniec-gry",
  "koniec-gry-focus",
]);

onMounted(() => {
  if (props.ifButtonOnFocusSceneWin === true) {
    infoWin.value.focus();
  }
});

const fanfary = new Audio(
  new URL("../assets/fanfary.mp3", import.meta.url).href,
);
//fanfary.play();

const soundPlanszaWygranaEtapu = new Audio(
  new URL("../assets/lektor/11.mp3", import.meta.url).href,
);

function playSoundPlanszaWygranaEtapu() {
  soundPlanszaWygranaEtapu.play();
}
</script>

<template>
  <div class="plansza-win">
    <div
      class="info-win2"
      ref="info-win2"
      tabindex="0"
      aria-label="Gratulacje! Udało ci się ukonczyć grę."
    >
      <h1 class="naglowek">Gratulacje!</h1>
      <h2 class="napis">Udało ci się ukończyć grę.</h2>
    </div>
    <img
      class="glosnik"
      src="../assets/glosnik.png"
      @click="playSoundPlanszaWygranaEtapu"
      @keydown.enter="playSoundPlanszaWygranaEtapu"
      tabindex="0"
      aria-label="odsłuchaj informację o wygranej"
    />
  </div>
  <button
    class="gram-jeszcze-1 my-button anim1"
    @click="$emit('jeszcze-raz')"
    @keydown.enter="$emit('jeszcze-raz-focus')"
    role="button"
  >
    Zagraj jeszcze raz
  </button>
  <button
    class="zakoncz-gre my-button anim1"
    @click="$emit('koniec-gry')"
    @keydown.enter="$emit('koniec-gry-focus')"
    role="button"
  >
    Zakończ grę
  </button>
</template>

<style scoped>
.plansza-win {
  background-color: #7ad4a5;
  height: 800px;
  width: 1600px;
  top: 161px;
  left: 95px;
  border: solid 12px #000000;
  border-radius: 70px;
  position: absolute;
  z-index: 4;
}

.glosnik {
  position: absolute;
  top: 50px;
  left: 1400px;
}

.glosnik:focus {
  outline: 2px solid #000000;
}

.info-win2 {
  position: absolute;
  height: 400px;
  width: 1200px;
  top: 90px;
  left: 190px;
}

.info-win2:focus {
  outline: 2px solid #000000;
}

.naglowek {
  color: #1f2d2b;
  font-size: 100px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  margin-top: 10px;
  top: 10px;
  left: 350px;
  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
}

.napis {
  color: #1f2d2b;
  font-size: 70px;
  font-style: bold;
  font-weight: 400;
  font-family: "Proxima Nova", sans-serif;
  white-space: nowrap;
  top: 80px;
  left: 200px;
  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
}

.gram-jeszcze-1 {
  color: #000000;
  font-size: 48px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  background-size: 583px 192px;
  background-position: -1px -1px;
  position: absolute;
  background-color: #ffffff;
  border-radius: 39px;
  top: 770px;
  left: 300px;
  width: 500px;
  height: 100px;
  z-index: 5;
  border: solid 5px #000000;
}

.gram-jeszcze-1:hover {
  cursor: pointer;
}

.gram-jeszcze-1:focus {
  outline: 5px solid #000000;
  outline-offset: 10px;
}

.zakoncz-gre {
  color: #000000;
  font-size: 48px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  background-size: 583px 192px;
  background-position: -1px -1px;
  background-color: #ffffff;
  border-radius: 39px;
  position: absolute;
  top: 770px;
  left: 975px;
  width: 500px;
  height: 100px;
  z-index: 5;
  border: solid 5px #000000;
}

.zakoncz-gre:hover {
  cursor: pointer;
}

.zakoncz-gre:focus {
  outline: 5px solid #000000;
  outline-offset: 10px;
}

/* The animation code */
@keyframes example {
  from {
    opacity: 0;
  }

  to {
    opacity: 100;
  }
}

/* The element to apply the animation to */
.anim1 {
  animation-name: example;
  animation-duration: 1s;
}
</style>
