export class Quests2 {
  kolekcja_assetów;
  numery_pol_quizz;
  tab_quizz;

  constructor() {
    this.kolekcja_assetów = [
      ["pytanie1_2", 1],
      ["pytanie2_2", 1],
      ["pytanie3_2", 1],
      ["pytanie4_2", 1],
      ["pytanie5_2", 1],
      ["pytanie6_2", 1],
      ["pytanie7_2", 1],
      ["pytanie8_2", 1],
      ["pytanie9_2", 1],
      ["pytanie10_2", 1],
    ];

    // propozycjia obiektowa rozwiązania kolekcji pytań do quizzów
    this.tab_quizz = [
      {
        id: 1,
        pytanie: 0,
        odpowiedz_text: [
          [
            "jest zła",
            "jest wesoła",
            "jest smutna",
            2,
            "../assets/obrazki/ania_zla.png",
            "../assets/obrazki/ania_wesola.png",
            "../assets/obrazki/ania_smutna.png",
            "../assets/lektor/18.mp3",
            "../assets/lektor/28.mp3",
            "../assets/lektor/17.mp3",
          ],
          [
            "jest wesoła",
            "jest smutna",
            "jest zła",
            1,
            "../assets/obrazki/ania_wesola.png",
            "../assets/obrazki/ania_smutna.png",
            "../assets/obrazki/ania_zla.png",
            "../assets/lektor/28.mp3",
            "../assets/lektor/17.mp3",
            "../assets/lektor/18.mp3",
          ],
          [
            "jest smutna",
            "jest zła",
            "jest wesoła",
            3,
            "../assets/obrazki/ania_smutna.png",
            "../assets/obrazki/ania_zla.png",
            "../assets/obrazki/ania_wesola.png",
            "../assets/lektor/17.mp3",
            "../assets/lektor/18.mp3",
            "../assets/lektor/28.mp3",
          ],
        ],
        odpowiedz: 2,
        tresc:
          "Ania dostała prezent na urodziny i klaszcze \nw dłonie. Jak się czuje?",
        trescAudio: "../assets/lektor/39.mp3",
      },
      {
        id: 2,
        pytanie: 1,
        odpowiedz_text: [
          [
            "smutek",
            "radość",
            "zdziwienie",
            1,
            "../assets/obrazki/kasia_smutna.png",
            "../assets/obrazki/kasia_radosna.png",
            "../assets/obrazki/kasia_zdziwiona.png",
            "../assets/lektor/15.mp3",
            "../assets/lektor/28.mp3",
            "../assets/lektor/17.mp3",
          ],
          [
            "radość",
            "zdziwienie",
            "smutek",
            3,
            "../assets/obrazki/kasia_radosna.png",
            "../assets/obrazki/kasia_zdziwiona.png",
            "../assets/obrazki/kasia_smutna.png",
            "../assets/lektor/28.mp3",
            "../assets/lektor/17.mp3",
            "../assets/lektor/15.mp3",
          ],
          [
            "zdziwienie",
            "smutek",
            "radość",
            2,
            "../assets/obrazki/kasia_zdziwiona.png",
            "../assets/obrazki/kasia_smutna.png",
            "../assets/obrazki/kasia_radosna.png",
            "../assets/lektor/17.mp3",
            "../assets/lektor/15.mp3",
            "../assets/lektor/28.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Kasia rozlała sok i zaczęła płakać. Co czuje?",
        trescAudio: "../assets/lektor/40.mp3",
      },
      {
        id: 4,
        pytanie: 2,
        odpowiedz_text: [
          [
            "jest wesoły",
            "jest przestraszony",
            "jest zły",
            2,
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/obrazki/tomek_przestraszony.png",
            "../assets/obrazki/tomek_zly.png",
            "../assets/lektor/21.mp3",
            "../assets/lektor/25.mp3",
            "../assets/lektor/20.mp3",
          ],
          [
            "jest przestraszony",
            "jest zły",
            "jest wesoły",
            1,
            "../assets/obrazki/tomek_przestraszony.png",
            "../assets/obrazki/tomek_zly.png",
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/lektor/25.mp3",
            "../assets/lektor/20.mp3",
            "/../assetslektor/21.mp3",
          ],
          [
            "jest zły",
            "jest wesoły",
            "jest przestraszony",
            3,
            "../assets/obrazki/tomek_zly.png",
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/obrazki/tomek_przestraszony.png",
            "../assets/lektor/20.mp3",
            "../assets/lektor/21.mp3",
            "../assets/lektor/25.mp3",
          ],
        ],
        odpowiedz: 2,
        tresc:
          "Tomek usłyszał głośny hałas i schował się pod stół. Jak się czuje?",
        trescAudio: "../assets/lektor/41.mp3",
      },
      {
        id: 5,
        pytanie: 3,
        odpowiedz_text: [
          [
            "smutek",
            "radość",
            "zdziwienie",
            3,
            "../assets/obrazki/basia_smutna.png",
            "../assets/obrazki/basia_radosna.png",
            "../assets/obrazki/basia_zdziwiona.png",
            "../assets/lektor/15.mp3",
            "../assets/lektor/14.mp3",
            "../assets/lektor/23.mp3",
          ],
          [
            "zdziwienie",
            "smutek",
            "radość",
            1,
            "../assets/obrazki/basia_zdziwiona.png",
            "../assets/obrazki/basia_smutna.png",
            "../assets/obrazki/basia_radosna.png",
            "../assets/lektor/23.mp3",
            "../assets/lektor/15.mp3",
            "../assets/lektor/14.mp3",
          ],
          [
            "radość",
            "zdziwienie",
            "smutek",
            2,
            "../assets/obrazki/basia_radosna.png",
            "../assets/obrazki/basia_zdziwiona.png",
            "../assets/obrazki/basia_smutna.png",
            "../assets/lektor/14.mp3",
            "../assets/lektor/23.mp3",
            "../assets/lektor/15.mp3",
          ],
        ],
        odpowiedz: 3,
        tresc:
          "Basia zobaczyła klauna w cyrku i otworzyła szeroko oczy. Co czuje?",
        trescAudio: "../assets/lektor/42.mp3",
      },
      {
        id: 7,
        pytanie: 4,
        odpowiedz_text: [
          [
            "jest przestraszony",
            "jest zły",
            "jest wesoły",
            2,
            "../assets/obrazki/michal_przestraszony.png",
            "../assets/obrazki/michal_zly.png",
            "../assets/obrazki/michal_wesoly.png",
            "../assets/lektor/25.mp3",
            "../assets/lektor/20.mp3",
            "../assets/lektor/21.mp3",
          ],
          [
            "jest zły",
            "jest wesoły",
            "jest przestraszony",
            1,
            "../assets/obrazki/michal_zly.png",
            "../assets/obrazki/michal_wesoly.png",
            "../assets/obrazki/michal_przestraszony.png",
            "../assets/lektor/20.mp3",
            "../assets/lektor/21.mp3",
            "../assets/lektor/25.mp3",
          ],
          [
            "jest wesoły",
            "jest przestraszony",
            "jest zły",
            3,
            "../assets/obrazki/michal_wesoly.png",
            "../assets/obrazki/michal_przestraszony.png",
            "../assets/obrazki/michal_zly.png",
            "../assets/lektor/21.mp3",
            "../assets/lektor/25.mp3",
            "../assets/lektor/20.mp3",
          ],
        ],
        odpowiedz: 2,
        tresc:
          "Michał stracił punkty w grze komputerowej i tupnął nogą. Jak się czuje?",
        trescAudio: "/lektor/43.mp3",
      },
      {
        id: 9,
        pytanie: 5,
        odpowiedz_text: [
          [
            "jest zdenerwowany",
            "jest spokojny",
            "jest przestraszony",
            2,
            "../assets/obrazki/antek_zdenerwowany.png",
            "../assets/obrazki/antek_spokojny.png",
            "../assets/obrazki/antek_przestraszony.png",
            "../assets/lektor/46.mp3",
            "../assets/lektor/45.mp3",
            "../assets/lektor/25.mp3",
          ],
          [
            "jest spokojny",
            "jest przestraszony",
            "jest zdenerwowany",
            1,
            "../assets/obrazki/antek_spokojny.png",
            "../assets/obrazki/antek_przestraszony.png",
            "../assets/obrazki/antek_zdenerwowany.png",
            "../assets/lektor/45.mp3",
            "../assets/lektor/25.mp3",
            "../assets/lektor/46.mp3",
          ],
          [
            "jest przestraszony",
            "jest zdenerwowany",
            "jest spokojny",
            3,
            "../assets/obrazki/antek_przestraszony.png",
            "../assets/obrazki/antek_zdenerwowany.png",
            "../assets/obrazki/antek_spokojny.png",
            "../assets/lektor/25.mp3",
            "../assets/lektor/46.mp3",
            "../assets/lektor/45.mp3",
          ],
        ],
        odpowiedz: 2,
        tresc:
          "Antek siedzi spokojnie i słucha ulubionej muzyki. Jak się czuje?",
        trescAudio: "../assets/lektor/44.mp3",
      },
      {
        id: 10,
        pytanie: 6,
        odpowiedz_text: [
          [
            "jest dumna",
            "jest smutna",
            "jest zła",
            1,
            "../assets/obrazki/ola_dumna.png",
            "../assets/obrazki/ola_smutna.png",
            "../assets/obrazki/ola_zla.png",
            "../assets/lektor/48.mp3",
            "../assets/lektor/17.mp3",
            "../assets/lektor/18.mp3",
          ],
          [
            "jest smutna",
            "jest zła",
            "jest dumna",
            3,
            "../assets/obrazki/ola_smutna.png",
            "../assets/obrazki/ola_zla.png",
            "../assets/obrazki/ola_dumna.png",
            "../assets/lektor/17.mp3",
            "../assets/lektor/18.mp3",
            "../assets/lektor/48.mp3",
          ],
          [
            "jest zła",
            "jest dumna",
            "jest smutna",
            2,
            "../assets/obrazki/ola_zla.png",
            "../assets/obrazki/ola_dumna.png",
            "../assets/obrazki/ola_smutna.png",
            "../assets/lektor/18.mp3",
            "../assets/lektor/48.mp3",
            "../assets/lektor/17.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc:
          "Ola dostała medal za bieg i uśmiecha się szeroko. Jak się czuje?",
        trescAudio: "../assets/lektor/47.mp3",
      },
      {
        id: 12,
        pytanie: 7,
        odpowiedz_text: [
          [
            "jest zawstydzony",
            "jest wesoły",
            "jest spokojny",
            1,
            "../assets/obrazki/kacper_zawstydzony.png",
            "../assets/obrazki/kacper_wesoly.png",
            "../assets/obrazki/kacper_spokojny.png",
            "../assets/lektor/50.mp3",
            "../assets/lektor/21.mp3",
            "../assets/lektor/45.mp3",
          ],
          [
            "jest wesoły",
            "jest spokojny",
            "jest zawstydzony",
            3,
            "../assets/obrazki/kacper_wesoly.png",
            "../assets/obrazki/kacper_spokojny.png",
            "../assets/obrazki/kacper_zawstydzony.png",
            "../assets/lektor/21.mp3",
            "../assets/lektor/45.mp3",
            "../assets/lektor/50.mp3",
          ],
          [
            "jest spokojny",
            "jest zawstydzony",
            "jest wesoły",
            2,
            "../assets/obrazki/kacper_spokojny.png",
            "../assets/obrazki/kacper_zawstydzony.png",
            "../assets/obrazki/kacper_wesoly.png",
            "../assets/lektor/45.mp3",
            "../assets/lektor/50.mp3",
            "../assets/lektor/21.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc:
          "Kacper potknął się na scenie i zrobił się czerwony na twarzy. Jak się czuje?",
        trescAudio: "../assets/lektor/49.mp3",
      },
      {
        id: 13,
        pytanie: 8,
        odpowiedz_text: [
          [
            "jest zaskoczona",
            "jest zdenerwowana",
            "jest dumna",
            1,
            "../assets/obrazki/basia_zaskoczona.png",
            "../assets/obrazki/basia_zdenerwowana.png",
            "../assets/obrazki/basia_dumna.png",
            "../assets/lektor/52.mp3",
            "../assets/lektor/38.mp3",
            "../assets/lektor/48.mp3",
          ],
          [
            "jest zdenerwowana",
            "jest dumna",
            "jest zaskoczona",
            3,
            "../assets/obrazki/basia_zdenerwowana.png",
            "../assets/obrazki/basia_dumna.png",
            "../assets/obrazki/basia_zaskoczona.png",
            "../assets/lektor/38.mp3",
            "../assets/lektor/48.mp3",
            "../assets/lektor/52.mp3",
          ],
          [
            "jest dumna",
            "jest zaskoczona",
            "jest zdenerwowana",
            2,
            "../assets/obrazki/basia_dumna.png",
            "../assets/obrazki/basia_zaskoczona.png",
            "../assets/obrazki/basia_zdenerwowana.png",
            "../assets/lektor/48.mp3",
            "../assets/lektor/52.mp3",
            "../assets/lektor/38.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc:
          "Basia usłyszała nagły hałas za drzwiami i zrobiła duże oczy. Jak się czuje?",
        trescAudio: "../assets/lektor/51.mp3",
      },
      {
        id: 15,
        pytanie: 9,
        odpowiedz_text: [
          [
            "jest wesoły",
            "jest zdenerwowany",
            "jest spokojny",
            2,
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/obrazki/tomek_zdenerwowany.png",
            "../assets/obrazki/tomek_spokojny.png",
            "../assets/lektor/21.mp3",
            "../assets/lektor/46.mp3",
            "../assets/lektor/45.mp3",
          ],
          [
            "jest zdenerwowany",
            "jest spokojny",
            "jest wesoły",
            1,
            "../assets/obrazki/tomek_zdenerwowany.png",
            "../assets/obrazki/tomek_spokojny.png",
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/lektor/46.mp3",
            "../assets/lektor/45.mp3",
            "../assets/lektor/21.mp3",
          ],
          [
            "jest spokojny",
            "jest wesoły",
            "jest zdenerwowany",
            3,
            "../assets/obrazki/tomek_spokojny.png",
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/obrazki/tomek_zdenerwowany.png",
            "../assets/lektor/45.mp3",
            "../assets/lektor/21.mp3",
            "../assets/lektor/46.mp3",
          ],
        ],
        odpowiedz: 2,
        tresc:
          "Tomek nie może znaleźć swojej zabawki i marszczy brwi. Jak się czuje?",
        trescAudio: "../assets/lektor/53.mp3",
      },
    ];
  }

  //funkcja która zwróci komplet astetów i parametrów rozwiązań do zadania
  pokaz_zadanie(krok_na_planszy) {
    if (krok_na_planszy === 1) {
      return this.kolekcja_assetów[0];
    }
    if (krok_na_planszy === 2) {
      return this.kolekcja_assetów[1];
    }
    if (krok_na_planszy === 4) {
      return this.kolekcja_assetów[2];
    }
    if (krok_na_planszy === 5) {
      return this.kolekcja_assetów[3];
    }
    if (krok_na_planszy === 7) {
      return this.kolekcja_assetów[4];
    }
    if (krok_na_planszy === 9) {
      return this.kolekcja_assetów[5];
    }
    if (krok_na_planszy === 10) {
      return this.kolekcja_assetów[6];
    }
    if (krok_na_planszy === 12) {
      return this.kolekcja_assetów[7];
    }
    if (krok_na_planszy === 13) {
      return this.kolekcja_assetów[8];
    }
    if (krok_na_planszy === 15) {
      return this.kolekcja_assetów[9];
    }
  }

  pokaz_zadanie_2(krok_na_planszy) {
    for (let n = 0; n <= this.tab_quizz.length; n++) {
      if (this.tab_quizz[n].id === krok_na_planszy) {
        return this.tab_quizz[n];
      }
    }
  }
}
