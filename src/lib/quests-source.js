// interface quizz_pojedyncz {
//   id: number;
//   pytanie: string;
//   odpowiedz: number;
//   odpowiedz_text: any[][];
//   tresc: string;
// }

export class Quests {
  kolekcja_assetów;
  numery_pol_quizz;
  tab_quizz;

  constructor() {
    this.tab_quizz = [
      {
        id: 1,
        pytanie: 0,
        odpowiedz_text: [
          [
            "radość",
            "smutek",
            1,
            "../assets/obrazki/kasia_radosna.png",
            "../assets/obrazki/kasia_smutna.png",
            "../assets/lektor/14.mp3",
            "../assets/lektor/15.mp3",
          ],
          [
            "smutek",
            "radość",
            2,
            "../assets/obrazki/kasia_smutna.png",
            "../assets/obrazki/kasia_radosna.png",
            "../assets/lektor/15.mp3",
            "../assets/lektor/14.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Dziecko śmieje się i podskakuje. Co czuje?",
        trescAria: "Dziecko śmieje się i podskakuje. Co czuje?",
        trescAudio: "../assets/lektor/13.mp3",
      },
      {
        id: 2,
        pytanie: 1,
        odpowiedz_text: [
          [
            "jest smutna",
            "jest zła",
            1,
            "../assets/obrazki/ola_smutna.png",
            "../assets/obrazki/ola_zla.png",
            "../assets/lektor/17.mp3",
            "../assets/lektor/18.mp3",
          ],
          [
            "jest zła",
            "jest smutna",
            2,
            "../assets/obrazki/ola_zla.png",
            "../assets/obrazki/ola_smutna.png",
            "../assets/lektor/18.mp3",
            "../assets/lektor/17.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Dziewczynka ma łzy w oczach. Jak się czuje?",
        trescAria: "Dziewczynka ma łzy w oczach. Jak się czuje?",
        trescAudio: "../assets/lektor/16.mp3",
      },
      {
        id: 4,
        pytanie: 2,
        odpowiedz_text: [
          [
            "jest zły",
            "jest wesoły",
            1,
            "../assets/obrazki/michal_zly.png",
            "../assets/obrazki/michal_wesoly.png",
            "../assets/lektor/20.mp3",
            "../assets/lektor/21.mp3",
          ],
          [
            "jest wesoły",
            "jest zły",
            2,
            "../assets/obrazki/michal_wesoly.png",
            "../assets/obrazki/michal_zly.png",
            "../assets/lektor/21.mp3",
            "../assets/lektor/20.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Chłopiec tupie nogą i krzyczy. Jak się czuje?",
        trescAria: "Chłopiec tupie nogą i krzyczy. Jak się czuje?",
        trescAudio: "/lektor/19.mp3",
      },
      {
        id: 5,
        pytanie: 3,
        odpowiedz_text: [
          [
            "zdziwienie",
            "smutek",
            1,
            "../assets/obrazki/ania_zdziwiona.png",
            "../assets/obrazki/ania_smutna.png",
            "../assets/lektor/23.mp3",
            "../assets/lektor/15.mp3",
          ],
          [
            "smutek",
            "zdziwienie",
            2,
            "../assets/obrazki/ania_smutna.png",
            "../assets/obrazki/ania_zdziwiona.png",
            "../assets/lektor/15.mp3",
            "../assets/lektor/23.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Dziewczynka otwiera szeroko oczy. Jest zaskoczona. Co czuje?",
        trescAria:
          "Dziewczynka otwiera szeroko oczy. Jest zaskoczona. Co czuje?",
        trescAudio: "../assets/lektor/22.mp3",
      },
      {
        id: 7,
        pytanie: 4,
        odpowiedz_text: [
          [
            "jest przestraszony",
            "jest wesoły",
            1,
            "../assets/obrazki/tomek_przestraszony.png",
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/lektor/25.mp3",
            "../assets/lektor/21.mp3",
          ],
          [
            "jest wesoły",
            "jest przestraszony",
            2,
            "../assets/obrazki/tomek_wesoly.png",
            "../assets/obrazki/tomek_przestraszony.png",
            "../assets/lektor/21.mp3",
            "../assets/lektor/25.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc:
          "Chłopiec chowa się za zasłonę, bo boi się burzy. Jak się czuje?",
        trescAria:
          "Chłopiec chowa się za zasłonę, bo boi się burzy. Jak się czuje?",
        trescAudio: "../assets/lektor/24.mp3",
      },
      {
        id: 9,
        pytanie: 5,
        odpowiedz_text: [
          [
            "jest zmęczona",
            "jest wesoła",
            1,
            "../assets/obrazki/ania_zmeczona.png",
            "../assets/obrazki/ania_wesola.png",
            "../assets/lektor/27.mp3",
            "../assets/lektor/28.mp3",
          ],
          [
            "jest wesoła",
            "jest zmęczona",
            2,
            "../assets/obrazki/ania_wesola.png",
            "../assets/obrazki/ania_zmeczona.png",
            "../assets/lektor/28.mp3",
            "../assets/lektor/27.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Dziewczynka ziewa i opiera głowę na poduszce. Jak się czuje?",
        trescAria:
          "Dziewczynka ziewa i opiera głowę na poduszce. Jak się czuje?",
        trescAudio: "../assets/lektor/26.mp3",
      },
      {
        id: 10,
        pytanie: 6,
        odpowiedz_text: [
          [
            "jest dumny",
            "jest smutny",
            1,
            "../assets/obrazki/kacper_dumny.png",
            "../assets/obrazki/kacper_smutny.png",
            "../assets/lektor/30.mp3",
            "../assets/lektor/31.mp3",
          ],
          [
            "jest smutny",
            "jest dumny",
            2,
            "../assets/obrazki/kacper_smutny.png",
            "../assets/obrazki/kacper_dumny.png",
            "../assets/lektor/31.mp3",
            "../assets/lektor/30.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc:
          "Chłopiec stoi z dumnie uniesioną głową i uśmiecha się. Jak się czuje?",
        trescAria:
          "Chłopiec stoi z dumnie uniesioną głową i uśmiecha się. Jak się czuje?",
        trescAudio: "../assets/lektor/29.mp3",
      },
      {
        id: 12,
        pytanie: 7,
        odpowiedz_text: [
          [
            "jest zawstydzona",
            "jest spokojna",
            1,
            "../assets/obrazki/basia_zawstydzona.png",
            "../assets/obrazki/basia_spokojna.png",
            "../assets/lektor/33.mp3",
            "../assets/lektor/34.mp3",
          ],
          [
            "jest spokojna",
            "jest zawstydzona",
            2,
            "../assets/obrazki/basia_spokojna.png",
            "../assets/obrazki/basia_zawstydzona.png",
            "../assets/lektor/34.mp3",
            "../assets/lektor/33.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Dziewczynka spuszcza wzrok \r\ni rumieni się. Jak się czuje?",
        trescAria: "Dziewczynka spuszcza wzrok i się rumieni. Jak się czuje?",
        trescAudio: "../assets/lektor/32.mp3",
      },
      {
        id: 13,
        pytanie: 8,
        odpowiedz_text: [
          [
            "ekscytację",
            "smutek",
            1,
            "../assets/obrazki/kacper_ekscytacja.png",
            "../assets/obrazki/kacper_smutny.png",
            "../assets/lektor/36.mp3",
            "../assets/lektor/15.mp3",
          ],
          [
            "smutek",
            "ekscytację",
            2,
            "../assets/obrazki/kacper_smutny.png",
            "../assets/obrazki/kacper_ekscytacja.png",
            "../assets/lektor/15.mp3",
            "../assets/lektor/36.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Chłopiec podskakuje z radości, bo dostał prezent. Co czuje?",
        trescAria:
          "Chłopiec podskakuje z radości, bo dostał prezent. Co czuje?",
        trescAudio: "../assets/lektor/35.mp3",
      },
      {
        id: 15,
        pytanie: 9,
        odpowiedz_text: [
          [
            "jest spokojna",
            "jest zdenerwowana",
            1,
            "../assets/obrazki/basia_spokojna.png",
            "../assets/obrazki/basia_zdenerwowana.png",
            "../assets/lektor/34.mp3",
            "../assets/lektor/38.mp3",
          ],
          [
            "jest zdenerwowana",
            "jest spokojna",
            2,
            "../assets/obrazki/basia_zdenerwowana.png",
            "../assets/obrazki/basia_spokojna.png",
            "../assets/lektor/38.mp3",
            "../assets/lektor/34.mp3",
          ],
        ],
        odpowiedz: 1,
        tresc: "Dziewczynka siedzi spokojnie i słucha muzyki. Jak się czuje?",
        trescAria:
          "Dziewczynka siedzi spokojnie i słucha muzyki. Jak się czuje?",
        trescAudio: "../assets/lektor/37.mp3",
      },
    ];
  }

  pokaz_zadanie_2(krok_na_planszy) {
    for (let n = 0; n <= this.tab_quizz.length; n++) {
      if (this.tab_quizz[n].id === krok_na_planszy) {
        return this.tab_quizz[n];
      }
    }
  }
}
