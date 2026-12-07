<script setup>
import { ref, onMounted, useTemplateRef, nextTick } from "vue";
import { metodyPomocnicze } from "../lib/metody-pomocnicze";
import { PawnMaps } from "../lib/pawn-maps";
import { Traps } from "../lib/traps";
import SceneTrap from "./SceneTrap.vue";
import SceneQuizz2 from "./SceneQuizz2.vue";

defineOptions({
  inheritAttrs: false,
});
const emit = defineEmits([
  "koniec-etap2",
  "przegrana2",
  "koniec-etap2-focus",
  "przegrana2-focus",
]);

const props = defineProps({
  ifButtonOnFocusMain2: Boolean,
  starsNumber: Number,
});

//obsługa focusa
const ifQuizzFocusOn2 = ref(false);
const ifTrapFocusOn = ref(false);
const ifRzucKostkaButtonOnFocus = ref(false);
const ifFocusEmitGlobal = ref(false);

//referencje do el html używane do obsługi focusa
const button_rzut = useTemplateRef("rzut2");
const napisRuch = useTemplateRef("ruchGracza2");
const kostkaOczka = useTemplateRef("oczkaKostka");

onMounted(() => {
  if (props.ifButtonOnFocusMain2 === true) {
    button_rzut.value.focus();
  }

  if (props.starsNumber === 4) {
    if_szansa1.value = true;
    if_szansa2.value = true;
    if_szansa3.value = true;
    if_szansa4.value = true;
  }
  if (props.starsNumber === 3) {
    if_szansa1.value = true;
    if_szansa2.value = true;
    if_szansa3.value = true;
    if_szansa4.value = false;
  }
  if (props.starsNumber === 2) {
    if_szansa1.value = true;
    if_szansa2.value = true;
    if_szansa3.value = false;
    if_szansa4.value = false;
  }
});
//roboczo tylko dla starej funkcji
const postac1 = ref("postać");

//pozycja startowa gracza nr 1
const krok_gracz1_na_planszy = ref(0);
//roboczo do edycji quizów
//const krok_gracz1_na_planszy = ref(3);

//zdefinowanie pozycji (mapy wszystkich pozycji) gracza nr 1
const pozycje_pionka_gracza1 = new PawnMaps().pionek_gracza1;

//początkowa ilość "szans"
const ilosc_szans = ref(props.starsNumber);

//widoczność przycisku Rzuć kostką
const if_rzuc_kostka = ref(true);

//informacja o ruchu gracza
const if_ruch_gracza = ref(false);

//widoczność kostki
const if_widok_kostki = ref(false);

//widoczność planszy pułapka
const if_widok_pulapki = ref(false);

//widoczność planszy quizz1
const if_widok_quizz2 = ref(false);
//roboczo do edycji quizów
//const if_widok_quizz2 = ref(true);

//wartość wskazujaca rodzaj pulapki rodzaju pułapki
const trapType = ref(0);

//wartości propsów planszy zasadzka
const titleTrap = ref("Zasadzka!");
const textTrap = ref("Cofasz się o 2 pola.");
const soundTrap = ref("/6.mp3");

//widoki szans na planszy

const if_szansa1 = ref(true);
const if_szansa2 = ref(true);
const if_szansa3 = ref(true);
const if_szansa4 = ref(true);

let kolekcja_widoków_kostki = [false, false, false, false, false, false];

const isSet1 = ref(kolekcja_widoków_kostki[0]);
const isSet2 = ref(kolekcja_widoków_kostki[1]);
const isSet3 = ref(kolekcja_widoków_kostki[2]);
const isSet4 = ref(kolekcja_widoków_kostki[3]);
const isSet5 = ref(kolekcja_widoków_kostki[4]);
const isSet6 = ref(kolekcja_widoków_kostki[5]);

//pozycja pionka
const pionek_top = ref(115);
const pionek_left = ref(385);

//flaga true/false pokazująca czy gracz nr 1 nie przeszedł całej planszy, wartość falsce wskazuje zakończenie ruchu na planszy
let kontrolka_ruch_na_planszy = true;

// licznik ruchu na planszy - faktyczny ruch pionka
let ruch_lokalny = 0;

let x;

//instancja obieku odpowiadającego za pułapki
const trap = new Traps();

//funkcjonalnosc ograniczająca ilośc wpadek - zmienne sterujace
const liczba_wyrzucona = ref(0);
const liczba_wpadek = ref(0);

const wyrzuconaWartoscKostki = ref("Kostka - liczba oczek: " + (x + 1));

// główny mechanizm gry
async function kostka_click() {
  if_ruch_gracza.value = true;
  await nextTick();

  //napisRuch.value.focus()

  if_rzuc_kostka.value = false; //  ukryj przycisk rzuć kostką
  //========================================================================================
  let i = 0; //  set your counter to 0
  //========================================================================================
  if_widok_kostki.value = true;
  //console.log("rzut");

  // funkcjonalnosc ograniczająca ilośc wpadek
  let wartoscWyrzuconaFirst = metodyPomocnicze.rzucaj();
  //console.log("oczka: " + wartoscWyrzuconaFirst);
  await nextTick();
  kostkaOczka.value.focus();
  if (liczba_wpadek.value < 2) {
    //console.log("ilość wpadek: " + liczba_wpadek.value);
    liczba_wyrzucona.value = wartoscWyrzuconaFirst;
  }
  if (
    liczba_wpadek.value >= 2 &&
    trap.czy_polapka(
      krok_gracz1_na_planszy.value + wartoscWyrzuconaFirst + 1,
    ) === true
  ) {
    //console.log("zmieniam");

    if (wartoscWyrzuconaFirst < 5) {
      liczba_wyrzucona.value = wartoscWyrzuconaFirst + 1;
    } else {
      liczba_wyrzucona.value = wartoscWyrzuconaFirst - 1;
    }
  } else {
    //console.log("ilość wpadek powyżej: " + liczba_wpadek.value);
    liczba_wyrzucona.value = wartoscWyrzuconaFirst;
  }
  //========================================koniec tej funcjonalnosci===============================================

  x = liczba_wyrzucona.value;
  wyrzuconaWartoscKostki.value = "Kostka - liczba oczek: " + (x + 1);
  let wynik_rzutu = x;
  //console.log(x);
  for (let i = 0; i < 6; i++) {
    if (i === x) {
      kolekcja_widoków_kostki[i] = true;
    } else {
      kolekcja_widoków_kostki[i] = false;
    }

    isSet1.value = kolekcja_widoków_kostki[0];
    isSet2.value = kolekcja_widoków_kostki[1];
    isSet3.value = kolekcja_widoków_kostki[2];
    isSet4.value = kolekcja_widoków_kostki[3];
    isSet5.value = kolekcja_widoków_kostki[4];
    isSet6.value = kolekcja_widoków_kostki[5];
  }

  //console.log(kolekcja_widoków_kostki);

  //!!============================ruch pionka loop =========================================
  const myLoopPionek = (arg_A, arg_B, arg_C) => {
    //  create a loop function
    setTimeout(async function () {
      //  call a 1s setTimeout when the loop is called

      pionek_left.value = arg_B[arg_C.value + i][0];
      pionek_top.value = arg_B[arg_C.value + i][1];

      //console.log(arg_B)
      //console.log(arg_C.value);
      //console.log(arg_B[arg_C.value + i]);

      //efekt dźwiękowy ruchu pionka
      const sound_ruch = new Audio(
        new URL("../assets/ruch_pionka.mp3", import.meta.url).href,
      );
      await nextTick();
      sound_ruch.play();

      if (ruch_lokalny >= 15) {
        //console.log("Zwycięstwo!");
        kontrolka_ruch_na_planszy = false;
        //console.log("wygrałeś!!!");
        wywolanie_sceny_koncowej();
      }

      ruch_lokalny++;

      i++; //  increment the counter

      if (i <= wynik_rzutu && ruch_lokalny <= 15) {
        myLoopPionek(arg_A, arg_B, arg_C); //  ..  again which will trigger another
      } else {
        dodanie_krokow();
        pulapka_czy_quizz();
      }
    }, 1000);
  };

  function dodanie_krokow() {
    krok_gracz1_na_planszy.value =
      krok_gracz1_na_planszy.value + wynik_rzutu + 1;
  }

  if (kontrolka_ruch_na_planszy === true) {
    //  start the loop
    myLoopPionek(postac1, pozycje_pionka_gracza1, krok_gracz1_na_planszy);

    //console.log("krok na planszy: " + krok_gracz1_na_planszy.value);
  }

  const pulapka_czy_quizz = () => {
    //console.log("sprawdzam czy pułapka albo quizz");
    //console.log(i);
    //console.log("wynik rzutu: " + wynik_rzutu);
    //console.log("kontrolka ruch na planszy: " + kontrolka_ruch_na_planszy);
    //if (i === (wynik_rzutu+1) && kontrolka_ruch_na_planszy === true) {
    if (kontrolka_ruch_na_planszy === true) {
      //console.log("pulapka albo quizz!!!");
      //console.log("krok gracza na planszy: " + krok_gracz1_na_planszy.value);
      // sprawdzenie czy gracz wpadł w pułapkę
      //console.log(trap.czy_polapka(krok_gracz1_na_planszy.value));
      //  tu w momencie kiedy gracz zanjdzie się na polu pułapka będzie go cofało a jak nie to odpala quizz
      if (trap.czy_polapka(krok_gracz1_na_planszy.value) === true) {
        //console.log("wpadka");
        //dodaje wpadki do licznika wpadek
        liczba_wpadek.value = liczba_wpadek.value + 1;
        //  pokazuje planszę pułapki
        setTimeout(async () => {
          soundTrap.value = metodyPomocnicze.pokazTekstPulapki(
            krok_gracz1_na_planszy.value,
          )[2];
          //console.log(soundTrap.value);
          await nextTick();
          if_widok_pulapki.value = true;
          await nextTick();
          titleTrap.value = metodyPomocnicze.pokazTekstPulapki(
            krok_gracz1_na_planszy.value,
          )[0];
          textTrap.value = metodyPomocnicze.pokazTekstPulapki(
            krok_gracz1_na_planszy.value,
          )[1];

          const sound_cofasz = new Audio(
            new URL("../assets/zla_odp.mp3", import.meta.url).href,
          );
          sound_cofasz.play();
        }, 1000);
      } else {
        //console.log("quiz");
        setTimeout(() => {
          if_widok_quizz2.value = true;
        }, 1000);
      }
    }
  };

  const wywolanie_sceny_koncowej = () => {
    //console.log("wywołanie sceny końcowej");
    if (ifFocusEmitGlobal.value === false) {
      emit("koniec-etap2");
    }
    if (ifFocusEmitGlobal.value === true) {
      emit("koniec-etap2-focus");
    }
  };
}

const koniecQuizu = () => {
  if (krok_gracz1_na_planszy.value < 15) {
    if_rzuc_kostka.value = true;
    if_ruch_gracza.value = false;

    const buttonRzutVis = new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(document.querySelector(".rzut2"));
      }, 300);
    });
  }

  if (krok_gracz1_na_planszy.value === 15) {
    if_rzuc_kostka.value = false;
    //console.log("plansza win!");
    emit("koniec-etap2");
  }
};

const koniecQuizuFocusOn = async () => {
  if (krok_gracz1_na_planszy.value < 15) {
    napisRuch.value.focus();
    setTimeout(() => {
      if_rzuc_kostka.value = true;
    }, 1000);

    setTimeout(() => {
      if_ruch_gracza.value = false;
      button_rzut.value.focus();
    }, 2000);
  }
  if (krok_gracz1_na_planszy.value === 15) {
    if_rzuc_kostka.value = false;
    napisRuch.value.focus();
    await nextTick();
    //console.log("plansza win focus!");
    ifFocusEmitGlobal.value = true;
    emit("koniec-etap2-focus");
  }
};

const koniecPulapki = () => {
  //console.log("emmiter - krok do tyłu");
  //console.log(krok_gracz1_na_planszy.value);

  let oIlePol = trapType.value;
  //console.log(oIlePol);

  if (krok_gracz1_na_planszy.value === 3) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value + 1;
    ruch_lokalny = ruch_lokalny + 1;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }
  if (krok_gracz1_na_planszy.value === 6) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value - 2;
    ruch_lokalny = ruch_lokalny - 2;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }
  if (krok_gracz1_na_planszy.value === 8) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value + 2;
    ruch_lokalny = ruch_lokalny + 2;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }
  if (krok_gracz1_na_planszy.value === 11) {
    krok_gracz1_na_planszy.value = 0;
    ruch_lokalny = 0;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value = 385;
    pionek_top.value = 115;
  }
  if (krok_gracz1_na_planszy.value === 14) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value - 1;
    ruch_lokalny = ruch_lokalny - 1;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }

  // koniec tego rozwiązania
  if_ruch_gracza.value = false;
  if_rzuc_kostka.value = true;
};

const koniecPulapkiFocusOn = () => {
  //console.log("emmiter - krok do tyłu");
  //console.log(krok_gracz1_na_planszy.value);

  if (krok_gracz1_na_planszy.value === 3) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value + 1;
    ruch_lokalny = ruch_lokalny + 1;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }
  if (krok_gracz1_na_planszy.value === 6) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value - 2;
    ruch_lokalny = ruch_lokalny - 2;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }
  if (krok_gracz1_na_planszy.value === 8) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value + 2;
    ruch_lokalny = ruch_lokalny + 2;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }
  if (krok_gracz1_na_planszy.value === 11) {
    krok_gracz1_na_planszy.value = 0;
    ruch_lokalny = 0;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value = 365;
    pionek_top.value = 115;
  }
  if (krok_gracz1_na_planszy.value === 14) {
    krok_gracz1_na_planszy.value = krok_gracz1_na_planszy.value - 1;
    ruch_lokalny = ruch_lokalny - 1;
    //console.log(krok_gracz1_na_planszy.value);
    pionek_left.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][0];
    pionek_top.value =
      pozycje_pionka_gracza1[krok_gracz1_na_planszy.value - 1][1];
  }

  // koniec tego rozwiązania

  napisRuch.value.focus();
  setTimeout(() => {
    if_rzuc_kostka.value = true;
  }, 1000);

  setTimeout(() => {
    if_ruch_gracza.value = false;
    button_rzut.value.focus();
  }, 2000);
};

const odejmijSzanse = () => {
  //console.log("odejmij szanse");
  ilosc_szans.value = ilosc_szans.value - 1;

  //console.log("ilosc_szans:" + ilosc_szans.value);

  if (ilosc_szans.value === 3) {
    if_szansa4.value = false;
  }
  if (ilosc_szans.value === 2) {
    if_szansa3.value = false;
  }
  if (ilosc_szans.value === 1) {
    if_szansa2.value = false;
    //console.log("przegrałeś!!!");
  }
  if (ilosc_szans.value === 0) {
    if_szansa1.value = false;
    //console.log("przegrałeś!!!");
    if_widok_quizz2.value = false;
    if (ifFocusEmitGlobal.value === false) {
      emit("przegrana2");
    }
    if (ifFocusEmitGlobal.value === true) {
      emit("przegrana2-focus");
    }
  }
};

function clickWithFocus(event) {
  event.preventDefault(); // Prevent native button click
  ifQuizzFocusOn2.value = true;
  ifTrapFocusOn.value = true;
  ifFocusEmitGlobal.value = true;
  kostka_click();
}

function clickWithMouse() {
  ifFocusEmitGlobal.value = false;
  kostka_click();
}
</script>
<template>
  <h1 class="sr-only">Gra planszowa - poziom 2</h1>
  <div class="tlo_main2" role="img" aria-label="gra planszowa - poziom 2"></div>
  <div
    class="ikona-start"
    role="img"
    alt="ikona"
    aria-label="miejsce startu gry"
  ></div>
  <div
    class="trasa"
    role="img"
    alt="grafika"
    aria-label="trasa gry zawierająca 16 pól"
  ></div>
  <div
    class="ikona-meta"
    role="img"
    alt="ikona"
    aria-label="miejsce mety gry"
  ></div>
  <div
    class="pionek1"
    :style="{ left: pionek_left + 'px', top: pionek_top + 'px' }"
    role="img"
    alt="pionek"
    aria-label="Pionek"
  ></div>
  <div class="panel-boczny">
    <div class="title-container">
      <!--<img class="strzalka-1" src="../assets/Line 8.png" />-->
      <h2 class="title"></h2>
      <!--<img class="strzalka-2" src="../assets/Line 7.png" />-->
    </div>
    <h2 class="szanse-napis">Szanse</h2>
    <div class="szanse-container">
      <img
        class="szansa"
        v-if="if_szansa1"
        src="../assets/szansa.png"
        alt="gwiazdka ikona szansy"
        aria-label="Szansa 1"
      />
      <img
        class="szansa"
        v-if="if_szansa2"
        src="../assets/szansa.png"
        alt="gwiazdka ikona szansy"
        aria-label="Szansa 2"
      />
      <img
        class="szansa"
        v-if="if_szansa3"
        src="../assets/szansa.png"
        alt="gwiazdka ikona szansy"
        aria-label="Szansa 3"
      />
      <img
        class="szansa"
        v-if="if_szansa4"
        src="../assets/szansa.png"
        alt="gwiazdka ikona szansy"
        aria-label="Szansa 4"
      />
    </div>
    <div class="ruch2" ref="ruchGracza2" v-if="if_ruch_gracza" tabindex="0">
      <p class="ruch-text">Ruch gracza</p>
    </div>
    <button
      class="rzut2 my-button anim1"
      ref="rzut2"
      v-if="if_rzuc_kostka"
      @click="clickWithMouse"
      @keydown.enter="clickWithFocus"
      role="button"
    >
      Rzuć kostką
    </button>
    <div class="pod-kostka"></div>
    <div
      class="kostka1"
      ref="oczkaKostka"
      tabindex="0"
      :class="{
        kostka1image1: isSet1,
        kostka1image2: isSet2,
        kostka1image3: isSet3,
        kostka1image4: isSet4,
        kostka1image5: isSet5,
        kostka1image6: isSet6,
      }"
      v-if="if_widok_kostki"
      role="img"
      alt="kostka do gry"
      :aria-label="wyrzuconaWartoscKostki"
    ></div>
  </div>
  <SceneTrap
    v-if="if_widok_pulapki"
    @koniec-pulapka="((if_widok_pulapki = false), koniecPulapki())"
    @koniec-pulapka-focus="
      if_widok_pulapki = false;
      koniecPulapkiFocusOn();
    "
    rel="preload"
    :ifButtonOnFocusTrap="ifTrapFocusOn"
    :titleOfTrap="titleTrap"
    :textOfTrap="textTrap"
    :soundOfTrap="soundTrap"
  />
  <SceneQuizz2
    v-if="if_widok_quizz2"
    @koniec-quizz="((if_widok_quizz2 = false), koniecQuizu())"
    @koniec-quizz-focus="((if_widok_quizz2 = false), koniecQuizuFocusOn())"
    @odejmij-szanse="odejmijSzanse"
    msg="Hej"
    :miejsceNaPlanszy="krok_gracz1_na_planszy"
    :ifButtonOnFocusQuizz2="ifQuizzFocusOn2"
    rel="preload"
  />
</template>

<style scoped>
.tlo_main2 {
  background-image: url("../assets/tlo.png");
  background-size: 1920px 1080px;
  height: 1080px;
  width: 1920px;
  top: 0px;
  left: 0px;
  position: absolute;
}

.ikona-start {
  background-image: url("../assets/start_2.png");
  background-size: 228px 167px;
  background-repeat: no-repeat;
  position: absolute;
  height: 167px;
  width: 228px;
  top: 82px;
  left: 94px;
  z-index: 0;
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

.trasa {
  background-image: url("../assets/PLANSZA.png");
  background-size: 1062px 756px;
  background-repeat: no-repeat;
  position: absolute;
  height: 756px;
  width: 1062px;
  top: 103px;
  left: 188px;
  z-index: 0;
}

.ikona-meta {
  background-image: url("../assets/Meta_2.png");
  background-size: 221px 90px;
  background-repeat: no-repeat;
  position: absolute;
  height: 90px;
  width: 221px;
  top: 883px;
  left: 1062px;
  z-index: 0;
}

.pionek1 {
  background-image: url("../assets/pionek.png");
  background-size: 70px 129px;
  background-repeat: no-repeat;
  width: 70px;
  height: 129px;
  position: absolute;
  z-index: 0;
}

.panel-boczny {
  position: absolute;
  width: 500px;
  height: 1080px;
  left: 1425px;
  background-color: #c45500;
}

.title-container {
  position: absolute;
  background-image: url("../assets/poziom2_title.png");
  background-size: 393px 135px;
  background-repeat: no-repeat;
  width: 393px;
  height: 235px;
  top: 28px;
  left: 55px;
}

.title {
  font-size: 70px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  color: #e9f4f0;
}

.strzalka-1 {
  height: 12px;
  width: 78px;
  margin-top: 96px;
  margin-right: 20px;
}

.strzalka-2 {
  height: 12px;
  width: 78px;
  margin-top: 96px;
  margin-left: 20px;
}

.szanse-napis {
  font-size: 3.3em;
  font-style: bold;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  color: #e9f4f0;
  position: absolute;
  top: 163px;
  left: 80px;
}

.szanse-container {
  margin-bottom: 0em;
  position: absolute;
  left: 25px;
  top: 300px;
}

.szansa {
  margin-left: 0.5em;
  margin-right: 0.5em;
  width: 100px;
  height: 100px;
}

.pod-kostka {
  position: absolute;
  width: 252px;
  height: 252px;
  background-color: #803604;
  border: 2px solid #e6f2ee;
  top: 683px;
  left: 119px;
}

.kostka1 {
  position: absolute;
  top: 710px;
  left: 145px;
  background-size: 200px 200px;
  background-repeat: no-repeat;
  height: 200px;
  width: 200px;
  z-index: 2;
}

.kostka1:focus {
  outline: 5px solid #ffffff;
  outline-offset: 10px;
}

.kostka1image1 {
  background-image: url("../assets/kostka_1oczko.png");
}

.kostka1image2 {
  background-image: url("../assets/kostka_2oczka.png");
}

.kostka1image3 {
  background-image: url("../assets/kostka_3oczka.png");
}

.kostka1image4 {
  background-image: url("../assets/kostka_4oczka.png");
}

.kostka1image5 {
  background-image: url("../assets/kostka_5oczek.png");
}

.kostka1image6 {
  background-image: url("../assets/kostka_6oczek.png");
}

.ruch2 {
  color: #e6f2ee;
  font-size: 40px;
  font-style: bold;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  background-size: 333px 86px;
  background-repeat: no-repeat;
  top: 557px;
  left: 82px;
  height: 86px;
  width: 333px;
  position: absolute;
  z-index: 2;
  text-align: center;
}

.ruch2:focus {
  outline: 5px solid #ffffff;
  outline-offset: 10px;
}

.ruch-text {
  position: absolute;
  margin-top: 0.5em;
  margin-left: 1.1em;
}

.rzut2 {
  font-size: 48px;
  font-style: bold;
  font-weight: 600;
  font-family: "Proxima Nova", sans-serif;
  color: #364341;
  margin-top: 50px;
  width: 355px;
  height: 103px;
  /* border: 4px solid rgb(0, 0, 0); */
  /*overflow: visible;*/
  background-color: #e6f2ee;
  /* border-radius: 30px; */
  margin-bottom: 0.3em;
  position: absolute;
  top: 498px;
  left: 73px;
  z-index: 3;
}

.rzut2:hover {
  cursor: pointer;
}

.rzut2:focus {
  outline: 5px solid #ffffff;
  outline-offset: 10px;
}

.szansa_ksztalt1 {
  background-image: url("../assets/zycie1.png");
  background-size: 72px 72px;
  background-repeat: no-repeat;

  height: 72px;
  width: 72px;
  position: absolute;
  z-index: 2;
}

.szansa1 {
  top: 387px;
  left: 1490px;
}

.szansa2 {
  top: 387px;
  left: 1590px;
}

.szansa3 {
  top: 387px;
  left: 1690px;
}

.szansa4 {
  top: 387px;
  left: 1790px;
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

/*anim1* The element to apply the animation to */
.anim1 {
  animation-name: example;
  animation-duration: 1s;
}
</style>
