<script setup>
import { onMounted, useTemplateRef } from "vue";
defineEmits(["jeszcze-raz", "jeszcze-raz-focus", "koniec-gry"]);

const props = defineProps({
  ifButtonOnFocus: Boolean,
});

const infoEnd = useTemplateRef("info-end1");

onMounted(() => {
  infoEnd.value.focus();
});

const przegrana_sound = new Audio(
  new URL("../assets/przegrana_gra.mp3", import.meta.url).href,
);
//przegrana_sound.play();

const soundPlanszaWygranaEtapu = new Audio(
  new URL("../assets/lektor/12.mp3", import.meta.url).href,
);

function playSoundPlanszaWygranaEtapu() {
  soundPlanszaWygranaEtapu.play();
}
</script>

<template>
  <div class="plansza-lose">
    <div
      class="info-end1"
      ref="info-end1"
      tabindex="0"
      aria-label="Przegrana. Chcesz spróbować jeszcze raz?"
    >
      <h2 class="naglowek">Przegrana.</h2>
      <h2 class="napis">Chcesz spróbować jeszcze raz?</h2>
    </div>
    <img
      class="glosnik"
      src="../assets/glosnik.png"
      @click="playSoundPlanszaWygranaEtapu"
      @keydown.enter="playSoundPlanszaWygranaEtapu"
      tabindex="0"
      aria-label="odsłuchaj informację o przegranej po poziomie pierwszym"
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
    role="button"
  >
    Zakończ grę
  </button>
</template>

<style scoped>
.plansza-lose {
  /* background-image: url("../assets/przegrana_plansza.png");
  background-size: 1920px 1080px; */
  background-color: #ec974d;
  height: 800px;
  width: 1600px;
  top: 161px;
  left: 95px;
  border: solid 12px #000000;
  border-radius: 70px;
  position: absolute;
  z-index: 5;
}

.glosnik {
  position: absolute;
  top: 50px;
  left: 1400px;
}

.glosnik:focus {
  outline: 2px solid #000000;
}

.info-end1 {
  position: absolute;
  height: 400px;
  width: 1200px;
  top: 90px;
  left: 190px;
}

.info-end1:focus {
  outline: 2px solid #000000;
}

.naglowek {
  color: #000000;
  font-size: 100px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  top: 0px;
  left: 355px;
  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
  white-space: nowrap;
}

.napis {
  color: #000000;
  font-size: 70px;
  font-style: bold;
  font-weight: 400;
  font-family: "Proxima Nova", sans-serif;
  white-space: nowrap;
  top: 200px;
  left: 120px;
  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
}

.gram-jeszcze-1 {
  color: #000000;
  background-color: #e9f4f0;
  font-size: 39px;
  font-style: bold;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  background-size: 583px 192px;
  background-position: -1px -2px;
  position: absolute;
  border-radius: 39px;
  top: 770px;
  left: 300px;
  width: 500px;
  height: 100px;
  z-index: 5;
  border: solid 5px #000000;
  /* border: 4px solid rgb(0, 187, 255); */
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
  background-color: #e9f4f0;
  font-size: 39px;
  font-style: bold;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  background-size: 583px 192px;
  background-position: -1px -2px;
  border-radius: 39px;
  position: absolute;
  top: 770px;
  left: 975px;
  width: 500px;
  height: 100px;
  z-index: 5;
  border: solid 5px #000000;
  /* border: 4px solid rgb(0, 187, 255); */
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
  /* from {background-color: red;}
  to {background-color: yellow;} */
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
