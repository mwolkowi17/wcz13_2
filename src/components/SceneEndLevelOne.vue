<script setup>
import { onMounted, useTemplateRef } from "vue";

const props = defineProps({
  ifButtonOnFocus: Boolean,
});

const infoWin = useTemplateRef("info-win1");

onMounted(() => {
  if (props.ifButtonOnFocus === true) {
    infoWin.value.focus();
  }
});

defineEmits([
  "gram-dalej",
  "gram-dalej-focus",
  "koniec-gry",
  "koniec-gry-focus",
]);

const fanfary = new Audio(
  new URL("../assets/fanfary.mp3", import.meta.url).href,
);
//fanfary.play();

const soundPlanszaWygranaEtapu = new Audio(
  new URL("../assets/lektor/10.mp3", import.meta.url).href,
);

function playSoundPlanszaWygranaEtapu() {
  soundPlanszaWygranaEtapu.play();
}
</script>

<template>
  <div class="plansza-win-level-one">
    <div
      class="info-win1"
      ref="info-win1"
      tabindex="0"
      aria-label="Brawo udało Ci się ukończyć Poziom 1. Chcesz grać dalej?"
    >
      <h1 class="naglowek">Brawo!</h1>
      <p class="napis">Udało ci się ukończyć <b>Poziom 1</b></p>
      <p class="napis-2">- chcesz grać dalej?</p>
    </div>
    <img
      class="glosnik"
      src="../assets/glosnik.png"
      tabindex="0"
      @click="playSoundPlanszaWygranaEtapu"
      @keydown.enter="playSoundPlanszaWygranaEtapu"
      aria-label="odsłuchaj informacji o ukończeniu poziomu"
    />
  </div>
  <button
    class="gram-jeszcze-1-level-one my-button anim1"
    @click="$emit('gram-dalej')"
    @keydown.enter="$emit('gram-dalej-focus')"
    role="button"
  >
    Gram dalej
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
.plansza-win-level-one {
  /* background-image: url("../assets/plansza_pol32.png");
  background-size: 1920px 1080px; */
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

.info-win1 {
  position: absolute;
  height: 400px;
  width: 1200px;
  top: 90px;
  left: 190px;
}

.info-win1:focus {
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
  left: 430px;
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
  left: 120px;
  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
}

.napis-2 {
  color: #1f2d2b;
  font-size: 70px;
  font-style: bold;
  font-weight: 400;
  font-family: "Proxima Nova", sans-serif;
  white-space: nowrap;
  top: 180px;
  left: 330px;
  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
}

.gram-jeszcze-1-level-one {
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
  /* border: 4px solid rgb(0, 187, 255); */
}

.gram-jeszcze-1-level-one:hover {
  cursor: pointer;
}

.gram-jeszcze-1-level-one:focus {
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
