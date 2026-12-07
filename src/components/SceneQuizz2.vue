<script setup>
import { ref, onMounted, useTemplateRef, nextTick } from "vue";
import { Quests2 } from "../lib/quests-source2.js";

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  miejsceNaPlanszy: Number,
  msg: String,
  ifButtonOnFocusQuizz2: Boolean,
});

const ifButtonKoniecQuizzuOnFocus = ref(false);

const pytanieWidok = useTemplateRef("pytanie1");
const odpowiedzWidok = useTemplateRef("info");

onMounted(() => {
  if (props.ifButtonOnFocusQuizz2 === true) {
    pytanieWidok.value.focus();
  }
});

const emit = defineEmits([
  "koniec-quizz",
  "koniec-quizz-focus",
  "odejmij-szanse",
]);

let nr_zestawu = Math.floor(Math.random() * 3);

//console.log(props.msg);
//console.log(props.miejsceNaPlanszy);

const quizz_assets_data = new Quests2();

const is_krzyzyk1 = ref(false);
const is_krzyzyk2 = ref(false);
const is_krzyzyk3 = ref(false);
const if_button_dalej = ref(false);
const if_odpowiedz_dobrze = ref(false);
const if_button_dalej_dobrze = ref(false);
const if_odpowiedz_zle = ref(false);
const if_button_dalej_zle = ref(false);
const czy_odpowiedz_poprawna = ref(false);
const czy_odpowiedz_zla = ref(false);

//czy zaznaczone
const zaznaczenieOdpowiedzi1 = ref(false);
const zaznaczenieOdpowiedzi2 = ref(false);
const zaznaczenieOdpowiedzi3 = ref(false);

const eksp1 = [
  "planszaQuizz1nr1",
  "planszaQuizz1nr2",
  "planszaQuizz1nr3",
  "planszaQuizz1nr4",
  "planszaQuizz1nr5",
  "planszaQuizz1nr6",
  "planszaQuizz1nr7",
  "planszaQuizz1nr8",
  "planszaQuizz1nr9",
  "planszaQuizz1nr10",
];

// dźwięk
const soundPytanie = new Audio(
  new URL(
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).trescAudio,
    import.meta.url,
  ).href,
);

const sound_odpowiedz_a = new Audio(
  new URL(
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][7],
    import.meta.url,
  ).href,
);

const sound_odpowiedz_b = new Audio(
  new URL(
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][8],
    import.meta.url,
  ).href,
);

const sound_odpowiedz_c = new Audio(
  new URL(
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][9],
    import.meta.url,
  ).href,
);

function zaznaczenie1() {
  //console.log("Zaznaczenie 1");
  if (
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][3] === 1
  ) {
    //console.log("Odpowiedź poprawna");
    czy_odpowiedz_poprawna.value = true;
    czy_odpowiedz_zla.value = false;
    zaznaczenieOdpowiedzi1.value = true;
    zaznaczenieOdpowiedzi2.value = false;
    zaznaczenieOdpowiedzi3.value = false;
  } else {
    //console.log("Odpowiedź zła");
    czy_odpowiedz_poprawna.value = false;
    czy_odpowiedz_zla.value = true;
    zaznaczenieOdpowiedzi1.value = true;
    zaznaczenieOdpowiedzi2.value = false;
    zaznaczenieOdpowiedzi3.value = false;
  }
}

function zaznaczenie2() {
  //console.log("Zaznaczenie 2");
  if (
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][3] === 2
  ) {
    //console.log("Odpowiedź poprawna");
    czy_odpowiedz_poprawna.value = true;
    czy_odpowiedz_zla.value = false;
    zaznaczenieOdpowiedzi1.value = false;
    zaznaczenieOdpowiedzi2.value = true;
    zaznaczenieOdpowiedzi3.value = false;
  } else {
    //console.log("Odpowiedź zła");
    czy_odpowiedz_poprawna.value = false;
    czy_odpowiedz_zla.value = true;
    zaznaczenieOdpowiedzi1.value = false;
    zaznaczenieOdpowiedzi2.value = true;
    zaznaczenieOdpowiedzi3.value = false;
  }
}

function zaznaczenie3() {
  //console.log("Zaznaczenie 3");
  if (
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][3] === 3
  ) {
    //console.log("Odpowiedź poprawna");
    czy_odpowiedz_poprawna.value = true;
    czy_odpowiedz_zla.value = false;
    zaznaczenieOdpowiedzi1.value = false;
    zaznaczenieOdpowiedzi2.value = false;
    zaznaczenieOdpowiedzi3.value = true;
  } else {
    //console.log("Odpowiedź zła");
    czy_odpowiedz_poprawna.value = false;
    czy_odpowiedz_zla.value = true;
    zaznaczenieOdpowiedzi1.value = false;
    zaznaczenieOdpowiedzi2.value = false;
    zaznaczenieOdpowiedzi3.value = true;
  }
}

function playSoundOdpA() {
  sound_odpowiedz_a.play();
}

function playSoundOdpB() {
  sound_odpowiedz_b.play();
}

function playSoundOdpC() {
  sound_odpowiedz_c.play();
}

function playSoundPytanie() {
  soundPytanie.play();
}

async function sprawdzOdpowiedz() {
  //console.log("Sprawdzam odpowiedź");
  if (czy_odpowiedz_poprawna.value) {
    //console.log("Odpowiedź poprawna!!!!");
    if_odpowiedz_dobrze.value = true;
    if_button_dalej_dobrze.value = true;
    if_button_dalej.value = false;
    is_krzyzyk1.value = false;
    is_krzyzyk2.value = false;
    is_krzyzyk3.value = false;
    const sound_dobrze = new Audio(
      new URL("../assets/Dobra_odp.mp3", import.meta.url).href,
    );
    sound_dobrze.play();

    await nextTick();

    //console.log(odpowiedzWidok.value);

    if (odpowiedzWidok && ifButtonKoniecQuizzuOnFocus.value === true) {
      odpowiedzWidok.value.focus();
    }
  } else {
    //console.log("Odpowiedź zła!!!!");
    if_odpowiedz_zle.value = true;
    if_button_dalej_zle.value = true;
    if_button_dalej.value = false;
    is_krzyzyk1.value = false;
    is_krzyzyk2.value = false;
    is_krzyzyk3.value = false;
    const sound_zle = new Audio(
      new URL("../assets/zla_odp.mp3", import.meta.url).href,
    );
    sound_zle.play();
    emit("odejmij-szanse");

    await nextTick();
    //console.log(odpowiedzWidok.value);

    if (odpowiedzWidok && ifButtonKoniecQuizzuOnFocus.value === true) {
      odpowiedzWidok.value.focus();
    }
  }
}

const soundOdpowiedzDobrze = new Audio(
  new URL("../assets/lektor/8.mp3", import.meta.url).href,
);

const soundOdpowiedzZle = new Audio(
  new URL("../assets/lektor/9.mp3", import.meta.url).href,
);

function playOdpowiedzDobrze() {
  soundOdpowiedzDobrze.play();
}

function playOdpowiedzZle() {
  soundOdpowiedzZle.play();
}

const imageQuestion1 = ref(
  new URL(
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][4],
    import.meta.url,
  ).href,
);

const imageQuestion2 = ref(
  new URL(
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][5],
    import.meta.url,
  ).href,
);

const imageQuestion3 = ref(
  new URL(
    quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).odpowiedz_text[
      nr_zestawu
    ][6],
    import.meta.url,
  ).href,
);
</script>
<template>
  <div
    class="planszaQuizz1"
    :class="
      eksp1[quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).pytanie]
    "
    role="img"
    aria-label="pytanie"
  >
    <h1 class="sr-only">Quizz</h1>
  </div>

  <p
    class="pytanie1"
    ref="pytanie1"
    tabindex="0"
    :aria-label="
      quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).tresc
    "
  >
    {{ quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy).tresc }}
  </p>

  <img
    class="pytanie-audio-play"
    src="../assets/glosnik.png"
    @click="playSoundPytanie()"
    @keydown.enter="playSoundPytanie"
    tabindex="0"
    aria-label="odsłuchaj pytanie"
  />

  <ul class="lista-odpowiedzi" role="list">
    <li>
      <div
        class="pojedyncza-odpowiedz1"
        role="checkbox"
        tabindex="0"
        :aria-checked="zaznaczenieOdpowiedzi1"
        @click="
          ((is_krzyzyk1 = true),
          (is_krzyzyk2 = false),
          (is_krzyzyk3 = false),
          (if_button_dalej = true),
          zaznaczenie1())
        "
        @keydown.enter="
          ((is_krzyzyk1 = true),
          (is_krzyzyk2 = false),
          (is_krzyzyk3 = false),
          (if_button_dalej = true),
          zaznaczenie1())
        "
      >
        <img
          :src="imageQuestion1"
          alt="obrazek twarzy"
          width="300"
          height="300"
        />
        <div class="blok-opis-odpowiedz">
          <span
            class="krzyzykA"
            v-if="is_krzyzyk1"
            role="img"
            alt="zaznaczenie odpowiedzi"
            aria-label="zaznaczona odpowiedź"
          ></span>
          <span class="pole-zazn anim1" aria-label="zaznacz odpowiedź 1"></span>

          <span
            class="odpowiedz anim1"
            v-html="
              quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy)
                .odpowiedz_text[nr_zestawu][0]
            "
          >
          </span>
        </div>
      </div>
      <img
        class="play-answer-sound1"
        src="../assets/glosnik.png"
        @click="playSoundOdpA"
        @keydown.enter="playSoundOdpA"
        tabindex="0"
        aria-label="odsłuchaj odpowiedź pierwszą"
      />
    </li>
    <li>
      <div
        class="pojedyncza-odpowiedz2"
        role="checkbox"
        tabindex="0"
        :aria-checked="zaznaczenieOdpowiedzi2"
        @click="
          ((is_krzyzyk2 = true),
          (is_krzyzyk1 = false),
          (is_krzyzyk3 = false),
          (if_button_dalej = true),
          zaznaczenie2())
        "
        @keydown.enter="
          ((is_krzyzyk2 = true),
          (is_krzyzyk1 = false),
          (is_krzyzyk3 = false),
          (if_button_dalej = true),
          zaznaczenie2())
        "
      >
        <img
          :src="imageQuestion2"
          alt="obrazek twarzy"
          width="300"
          height="300"
        />
        <div class="blok-opis-odpowiedz">
          <span
            class="krzyzykA"
            role="img"
            v-if="is_krzyzyk2"
            alt="zaznaczenie odpowiedzi"
            aria-label="zaznaczona odpowiedź"
          ></span>
          <span class="pole-zazn anim1" aria-label="zaznacz odpowiedź 2"></span>

          <span
            class="odpowiedz anim1"
            v-html="
              quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy)
                .odpowiedz_text[nr_zestawu][1]
            "
          >
          </span>
        </div>
      </div>
      <img
        class="play-answer-sound2"
        src="../assets/glosnik.png"
        @click="playSoundOdpB"
        @keydown.enter="playSoundOdpB"
        tabindex="0"
        aria-label="odsłuchaj odpowiedź drugą"
      />
    </li>
    <li>
      <div
        class="pojedyncza-odpowiedz3"
        role="checkbox"
        tabindex="0"
        :aria-checked="zaznaczenieOdpowiedzi3"
        @click="
          ((is_krzyzyk3 = true),
          (is_krzyzyk1 = false),
          (is_krzyzyk2 = false),
          (if_button_dalej = true),
          zaznaczenie3())
        "
        @keydown.enter="
          ((is_krzyzyk3 = true),
          (is_krzyzyk1 = false),
          (is_krzyzyk2 = false),
          (if_button_dalej = true),
          zaznaczenie3())
        "
      >
        <img
          :src="imageQuestion3"
          alt="obrazek twarzy"
          width="300"
          height="300"
        />
        <div class="blok-opis-odpowiedz">
          <span
            class="krzyzykA"
            v-if="is_krzyzyk3"
            role="img"
            alt="zaznaczenie odpowiedzi"
            aria-label="zaznaczona odpowiedź"
          ></span>
          <span class="pole-zazn anim1" aria-label="zaznacz odpowiedź 3"></span>

          <span
            class="odpowiedz anim1"
            v-html="
              quizz_assets_data.pokaz_zadanie_2(props.miejsceNaPlanszy)
                .odpowiedz_text[nr_zestawu][2]
            "
          >
          </span>
        </div>
      </div>
      <img
        class="play-answer-sound3"
        src="../assets/glosnik.png"
        @click="playSoundOdpC"
        @keydown.enter="playSoundOdpC"
        tabindex="0"
        aria-label="odsłucha odpowiedź trzecią"
      />
    </li>
  </ul>

  <button
    class="button-dalej my-button"
    v-if="if_button_dalej"
    @click="sprawdzOdpowiedz()"
    @keydown.enter="
      ifButtonKoniecQuizzuOnFocus = true;
      sprawdzOdpowiedz;
    "
    role="button"
  >
    Sprawdź odpowiedź
  </button>
  <div class="plansza-dobrze" v-if="if_odpowiedz_dobrze">
    <div
      class="info"
      ref="info"
      tabindex="0"
      aria-label="Brawo! Prawidłowa odpowiedź."
    >
      <p class="naglowek-after-quizz naglowek-dobrze">Brawo!</p>
      <p class="napis-odpowiedz napis-dobrze">Prawidłowa odpowiedź.</p>
    </div>
    <img
      class="glosnik_brawo"
      src="../assets/glosnik.png"
      @click="playOdpowiedzDobrze"
      @keydown.enter="playOdpowiedzDobrze"
      tabindex="0"
      aria-label="odsłuchaj informacji o gratulacjach"
    />
  </div>
  <button
    class="button-dalej-dobrze my-button anim1"
    v-if="if_button_dalej_dobrze"
    @click="
      ((if_odpowiedz_dobrze = false),
      (if_button_dalej_dobrze = false),
      $emit('koniec-quizz'))
    "
    @keydown.enter="
      ((if_odpowiedz_dobrze = false),
      (if_button_dalej_dobrze = false),
      $emit('koniec-quizz-focus'))
    "
    role="button"
  >
    Dalej
  </button>
  <div class="plansza-zle" v-if="if_odpowiedz_zle">
    <div
      class="info-zle"
      ref="info"
      tabindex="0"
      aria-label="Źle! Nieprawidłowa odpowiedź. Tracisz jedną szansę"
    >
      <p class="naglowek-after-quizz naglowek-zle">Źle!</p>
      <p class="napis-odpowiedz napis-zle">Nieprawidłowa odpowiedź.</p>
    </div>
    <img
      class="glosnik_zle"
      src="../assets/glosnik.png"
      @click="playOdpowiedzZle"
      @keydown.enter="playOdpowiedzZle"
      tabindex="0"
      aria-label="odsłuchaj informację o złej odpowiedzi"
    />
  </div>
  <button
    class="button-dalej-zle my-button anim1"
    v-if="if_button_dalej_zle"
    @click="
      ((if_odpowiedz_zle = false),
      (if_button_dalej_zle = false),
      $emit('koniec-quizz'))
    "
    @keydown.enter="
      ((if_odpowiedz_dobrze = false),
      (if_button_dalej_dobrze = false),
      $emit('koniec-quizz-focus'))
    "
    role="button"
  >
    Dalej
  </button>
</template>

<style scoped>
.planszaQuizz1 {
  background-size: 1174px 806px;
  background-repeat: no-repeat;
  background-color: #f2f2f2;
  border: 2px solid #000000;
  height: 806px;
  width: 1174px;
  position: absolute;
  left: 147px;
  top: 130px;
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

.planszaQuizz1nr1 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr2 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr3 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr4 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr5 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr6 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr7 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr8 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr9 {
  background-image: url("../assets/pytanie_puste.png");
}

.planszaQuizz1nr10 {
  background-image: url("../assets/pytanie_puste.png");
}

.pytanie1 {
  color: #000000;
  opacity: 1;
  /* tutaj na potrzeby czytnika można dać 0 */
  font-size: 35px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  white-space: pre-wrap;
  position: absolute;
  top: 130px;
  left: 235px;
  padding: 20px;
  display: inline-block;
  width: 800px;
}

.pytanie1:focus {
  outline: 2px solid #000000 !important;
}

.pytanie-audio-play {
  position: absolute;
  top: 180px;
  left: 1200px;
}

ul {
  display: block;
  margin-block-start: 1em;
  margin-block-end: 1em;
}

li {
  display: inline-block;
  margin-bottom: 20px;
  margin-left: 70px;
}

.lista-odpowiedzi {
  position: absolute;
  left: 120px;
  top: 270px;
  list-style: none;
}

.pojedyncza-odpowiedz1 {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: start;
  padding: 0.5rem 1rem;
  width: 300px;
}

.pojedyncza-odpowiedz1:focus {
  outline: 2px solid #000000 !important;
}

.pojedyncza-odpowiedz2 {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: start;
  padding: 0.5rem 1rem;
  left: 450px;
  width: 300px;
}

.pojedyncza-odpowiedz2:focus {
  outline: 2px solid #000000 !important;
}

.pojedyncza-odpowiedz3 {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: start;
  padding: 0.5rem 1rem;
  left: 780px;
  width: 300px;
}

.pojedyncza-odpowiedz3:focus {
  outline: 2px solid #000000 !important;
}

.blok-opis-odpowiedz {
  display: inline-block;
  vertical-align: middle;
  width: 450px;
  height: 100px;
  margin-top: 30px;
}

.pole-zazn {
  display: inline-block;
  border: rgb(29, 56, 80) solid 2px;
  height: 81px;
  width: 81px;
  margin-right: 1rem;
  margin-left: 0em;
}

.pole-zazn:hover {
  cursor: pointer;
}

.pole-zazn:focus {
  outline: 2px solid #000000 !important;
}

.pole1 {
  left: 200px;
  top: 455px;
}

.pole1:hover {
  cursor: pointer;
}

.pole2 {
  left: 200px;
  top: 585px;
}

.pole2:hover {
  cursor: pointer;
}

.pole3 {
  left: 200px;
  top: 715px;
}

.pole3:hover {
  cursor: pointer;
}

.krzyzykA {
  background-image: url("../assets/krzyzyk.png");
  background-size: 73px 73px;
  background-repeat: no-repeat;
  height: 73px;
  width: 73px;
  left: 22px;
  top: 345px;
  position: absolute;
  z-index: 1;
}

.odpowiedz {
  display: inline-block;
  vertical-align: top;
  color: #000000;
  font-size: 25px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  white-space: nowrap;
  margin-top: 18px;
}

.play-answer-sound1 {
  position: absolute;
  left: 130px;
  top: 450px;
}
.play-answer-sound2 {
  position: absolute;
  left: 470px;
  top: 450px;
}

.play-answer-sound3 {
  position: absolute;
  left: 800px;
  top: 450px;
}

.button-dalej {
  color: #ffffff;
  background-color: #23909a;
  border: 10px solid #275c60;
  font-size: 37px;
  font-style: bold;
  font-weight: 500;
  font-family: "Proxima Nova", sans-serif;
  background-size: 394px 87px;
  background-repeat: no-repeat;
  border-radius: 39px;
  top: 830px;
  left: 550px;
  height: 87px;
  width: 394px;
  position: absolute;
  z-index: 2;
}

.button-dalej:hover {
  cursor: pointer;
}

.button-dalej:focus {
  outline: 5px solid #000000 !important;
  outline-offset: 10px;
}

.plansza-dobrze {
  /* background-image: url("../assets/KOMUNIKAT_dobra_odp.png");
  background-size: 1212px 533px;
  background-repeat: no-repeat; */
  background-color: #6bcf9a;
  border: solid 12px #227757;
  border-radius: 70px;
  height: 500px;
  width: 1100px;
  position: absolute;
  left: 175px;
  top: 275px;
}

.glosnik_brawo {
  position: absolute;
  top: 30px;
  left: 980px;
}

.glosnik_zle {
  position: absolute;
  top: 30px;
  left: 980px;
}

.info {
  height: 273px;
  width: 832px;
  position: absolute;
  left: 140px;
  top: 50px;
}

.info:focus {
  outline: 2px solid #000000 !important;
}

.info-zle {
  height: 273px;
  width: 832px;
  position: absolute;
  left: 140px;
  top: 50px;
}

.info-zle:focus {
  outline: 2px solid #000000 !important;
}

.plansza-zle {
  /* background-image: url("../assets/KOMUNIKAT_zla_odp.png");
  background-size: 1212px 533px;
  background-repeat: no-repeat; */
  background-color: #e98b39;
  border: solid 12px #7a1f1f;
  border-radius: 70px;
  height: 500px;
  width: 1100px;
  position: absolute;
  left: 175px;
  top: 275px;
}

.naglowek-after-quizz {
  font-size: 100px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  top: -90px;
  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
}

.naglowek-dobrze {
  left: 230px;
  color: #000000;
}

.naglowek-zle {
  left: 330px;
  color: #000000;
}

.napis-odpowiedz {
  /* color: rgb(255, 255, 255); */
  font-size: 70px;
  font-style: bold;
  font-weight: 400;
  font-family: "Proxima Nova", sans-serif;
  white-space: nowrap;
  top: 80px;

  height: 88px;
  width: 333px;
  position: absolute;
  z-index: 2;
}

.napis-dobrze {
  left: 50px;
  color: #000000;
}

.napis-zle {
  left: 0px;
  color: #000000;
}

.button-dalej-dobrze {
  color: #000000;
  background-color: #ffffff;
  font-size: 80px;
  font-style: bold;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  background-size: 301px 117px;
  background-position: -2px -1px;
  background-repeat: no-repeat;
  border: solid 5px #000000;
  border-radius: 39px;
  top: 630px;
  left: 575px;
  height: 117px;
  width: 301px;
  position: absolute;
  z-index: 2;
}

.button-dalej-dobrze:hover {
  cursor: pointer;
}

.button-dalej-dobrze:focus {
  outline: 5px solid #000000 !important;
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

.button-dalej-zle {
  color: #000000;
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
  top: 630px;
  left: 595px;
  height: 117px;
  width: 301px;
  position: absolute;
  z-index: 2;
}

.button-dalej-zle:hover {
  cursor: pointer;
}

.button-dalej-zle:focus {
  outline: 5px solid #000000 !important;
  outline-offset: 10px;
}

/* The element to apply the animation to */
.anim1 {
  animation-name: example;
  animation-duration: 1s;
}
</style>
