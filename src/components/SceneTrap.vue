<script setup>
import { ref, onMounted, useTemplateRef, nextTick } from "vue";

defineEmits(["koniec-pulapka", "koniec-pulapka-focus"]);

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  ifButtonOnFocusTrap: Boolean,
  titleOfTrap: String,
  textOfTrap: String,
  soundOfTrap: String,
});

const trapWidok = useTemplateRef("info-trap");
let soundTrap;
onMounted(() => {
  // const elementToFocus = document.querySelector(".info-trap")
  // if (elementToFocus&&props.ifButtonOnFocusTrap===true) {
  //   elementToFocus.focus();
  // }
  if (props.ifButtonOnFocusTrap === true) {
    trapWidok.value.focus();
  }
  soundTrap = new Audio(new URL(props.soundOfTrap, import.meta.url).href);
  //console.log(props.soundOfTrap);
});

function koniecPulapki() {
  // Emit the event to notify the parent component that the trap has ended
  //console.log("Koniec pulapki");
}

function playSoundTrap() {
  soundTrap.play();
}
</script>
<template>
  <div class="pulapka1">
    <div
      class="info-trap"
      ref="info-trap"
      tabindex="0"
      :aria-label="props.titleOfTrap + props.textOfTrap"
    >
      <h2 class="naglowek">{{ props.titleOfTrap }}</h2>
      <h3 class="napis">{{ props.textOfTrap }}</h3>
    </div>
    <img
      class="glosnik"
      src="../assets/glosnik.png"
      @click="playSoundTrap"
      @keydown.enter="playSoundTrap"
      tabindex="0"
      aria-label="odsłuchaj informację o pułapce"
    />
  </div>
  <div
    class="przycisk_pulapka1 my-button anim1"
    @click="
      $emit('koniec-pulapka');
      koniecPulapki();
    "
    @keydown.enter="$emit('koniec-pulapka-focus')"
    role="button"
    tabindex="0"
  >
    Dalej
  </div>
</template>
<style scoped>
.pulapka1 {
  /* background-image: url("../assets/plansza_zasadzka.png");
  background-size: 1212px 533px;
  background-repeat: no-repeat; */
  background-color: #e67e22;
  border: 12px solid #7a1f1f;
  border-radius: 70px;
  height: 533px;
  width: 1212px;
  position: absolute;
  left: 100px;
  top: 250px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
}

.glosnik {
  position: absolute;
  top: 30px;
  left: 1070px;
}

.info-trap {
  height: 256px;
  width: 912px;
  /* position: absolute;
  left: 200px;
  top: 50px; */
  margin-top: 3em;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.info-trap:focus {
  outline: 2px solid #000000 !important;
}

.naglowek {
  color: #000000;
  font-size: 100px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  margin-bottom: 0em;
  margin-top: 0.2em;
  height: 88px;
  width: 333px;
  display: flex;
  justify-content: center;
  z-index: 2;
}

.napis {
  color: #000000;
  font-size: 70px;
  font-style: bold;
  font-weight: 400;
  font-family: "Proxima Nova", sans-serif;
  white-space: nowrap;
  margin-top: 0.5em;
  margin-bottom: 0.6em;
  height: 88px;
  width: 333px;
  z-index: 2;
  display: flex;
  justify-content: center;
}

.przycisk_pulapka1 {
  color: #1f2d2b;
  background-color: #ebf3f4;
  font-size: 80px;
  font-style: bold;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  background-size: 301px 117px;
  background-position: -2px -1px;
  background-repeat: no-repeat;
  border: solid 5px #000000;
  border-radius: 39px;
  top: 610px;
  left: 565px;
  height: 117px;
  width: 301px;
  position: absolute;
  z-index: 2;
  text-align: center;
  padding-top: 10px;
}

.przycisk_pulapka1:hover {
  cursor: pointer;
}

.przycisk_pulapka1:focus {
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
