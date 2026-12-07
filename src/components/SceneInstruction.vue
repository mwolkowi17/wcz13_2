<script setup>
import { onMounted, useTemplateRef } from "vue";

const props = defineProps({
  ifButtonOnFocus: Boolean,
});

const emit = defineEmits(["koniec-instrukcja", "koniec-instrukcja-focus"]);

const infoToFocuse = useTemplateRef("info-instrukcja");
onMounted(() => {
  //dodanie warunku propsu
  if (props.ifButtonOnFocus === true) {
    infoToFocuse.value.focus();
  }
});

const textToDisplay =
  "Gra składa się z dwóch poziomów. Na początku otrzymujesz trzy szanse." +
  " Rzuć kostką i idź do przodu o tyle pól, ile oczek wypadło na kostce.";

const textToDisplay2 = "– na polach ze znakiem zapytania czeka cię pytanie.";

const textToDisplay3 = "– na polach z wykrzyknikiem czeka cię niespodzianka.";

const textToDisplay4 =
  "Poprawna odpowiedź – rzucasz kostką ponownie. Niepoprawna odpowiedź" +
  " – tracisz jedną szansę. Jeśli wygrasz poziom 1, to otrzymujesz dodatkową szansę." +
  " Utrata wszystkich szans oznacza koniec gry.";
const textToDisplay5 = "Powodzenia!";

const textToDisplayCzytnik =
  "Zasady gry " +
  "Gra składa się z dwóch poziomów. Na początku otrzymujesz trzy szanse." +
  " Rzuć kostką i idź do przodu o tyle pól, ile oczek wypadło na kostce." +
  "– na polach ze znakiem zapytania czeka cię pytanie." +
  "– na polach z wykrzyknikiem czeka cię niespodzianka." +
  "Poprawna odpowiedź – rzucasz kostką ponownie. Niepoprawna odpowiedź" +
  "– tracisz jedną szansę. Jeśli wygrasz poziom 1, to otrzymujesz dodatkową szansę." +
  "Utrata wszystkich szans oznacza koniec gry. Powodzenia!" +
  " Po grze możesz poruszać się za pomocą klawiszy TAB, kombinacji klawiszy Shift i TAB oraz klawisza Enter, którym zatwierdzasz swój wybór" +
  " W grze usłyszysz także sygnały dźwiękowe, oznaczające odpowiednio ruch pionka, prawidłową lub złą odpowiedź, wygraną etapu lub wygraną całej gry oraz dźwięk" +
  "informujący cię o przegranej";

// dźwięk
const soundInstrukcja = new Audio(
  new URL("../assets/lektor/2.mp3", import.meta.url).href,
);

function togglePlayInstrukcja() {
  if (soundInstrukcja.paused) {
    soundInstrukcja.play();
  } else {
    soundInstrukcja.pause();
  }
}

function endInstruction() {
  soundInstrukcja.pause();
  soundInstrukcja.currentTime = 0;
  emit("koniec-instrukcja");
}

function endInstructionFocus() {
  soundInstrukcja.pause();
  soundInstrukcja.currentTime = 0;
  emit("koniec-instrukcja-focus");
}
</script>
<template>
  <div class="tlo1" aria-label="Zasady gry">
    <div class="container">
      <div
        class="info-instrukcja"
        ref="info-instrukcja"
        tabindex="0"
        :aria-label="textToDisplayCzytnik"
      >
        <h1 class="instrukcja-title">Zasady gry</h1>
        <div class="container-instrukcja">
          <span class="instrukcja" v-html="textToDisplay"></span>
          <div class="icon-text">
            <img class="pytajnik" alt="" src="../assets/pyt.png" />
            <span class="instrukcja" v-html="textToDisplay2"></span>
          </div>
          <img class="wykrzyknik" alt="" src="../assets/niesp.png" />
          <span class="instrukcja" v-html="textToDisplay3"></span>
          <p class="instrukcja instrukcja-par1" v-html="textToDisplay4"></p>
          <p class="instrukcja instrukcja-par2" v-html="textToDisplay5"></p>
        </div>
      </div>
    </div>

    <img
      src="../assets/dalej_zasady.png"
      class="dalej my-button anim1"
      @click="endInstruction"
      @keydown.enter="endInstructionFocus"
      role="button"
      tabindex="0"
      aria-label="Przycisk dalej"
    />
    <img
      class="glosnik"
      src="../assets/glosnik.png"
      @click="togglePlayInstrukcja"
      @keydown.enter="togglePlayInstrukcja"
      tabindex="0"
      aria-label="Odsłuchaj instrukcję"
    />
  </div>
</template>

<style scoped>
.tlo1 {
  background-image: url("../assets/tlo.png");
  background-size: 1920px 1080px;
  height: 1080px;
  width: 1920px;
  top: 0px;
  left: 0px;
  position: absolute;
}

.container {
  position: absolute;
  height: 913px;
  width: 1228px;
  background-color: #fff9eb;
  top: 85px;
  left: 346px;
  border: 12px solid #7a1f1f;
  border-radius: 82px;
}

.info-instrukcja {
  height: 780px;
  width: 1070px;
  top: 40px;
  left: 79px;
  position: absolute;
  overflow: visible;
  border: 2px solid transparent;
}

.info-instrukcja:focus {
  border: 2px solid black;
}

.container-instrukcja {
  display: inline-block;
  padding: 8px 16px;
  overflow: auto;
}

.instrukcja-title {
  color: #3b2f2f;
  font-size: 50px;
  font-style: normal;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  margin: 0px;
  text-align: center;
}

.glosnik {
  position: absolute;
  top: 150px;
  left: 1450px;
  z-index: 2;
}

.icon-text {
  display: block;
}

.instrukcja {
  color: rgb(0, 0, 0);
  font-size: 40px;
  font-style: normal;
  font-weight: 400;
  font-family: "Proxima Nova", sans-serif;
  line-height: 1.5;
  position: relative;
}

.pytajnik {
  position: relative;
  margin-top: 0.8em;
  margin-bottom: -1.2em;
  margin-right: 1em;
}

.wykrzyknik {
  position: relative;
  margin-top: 0.8em;
  margin-bottom: -1.2em;
  margin-right: 1em;
}

.instrukcja-par1 {
  margin-top: 0.1em;
  margin-bottom: 0em;
}

.instrukcja-par2 {
  margin-top: 0em;
  margin-bottom: 0em;
}

.dalej {
  font-size: 48px;
  font-style: Semibold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  width: 251px;
  height: 112px;
  background-size: 1920px 1080px;
  overflow: visible;
  position: absolute;
  top: 873px;
  left: 838px;
  z-index: 2;
}

.dalej:focus {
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
