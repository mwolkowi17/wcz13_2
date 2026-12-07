<script setup>
import { onMounted, useTemplateRef } from "vue";
defineEmits(["wybor-levelu1", "wybor-levelu1-focus"]);

const props = defineProps({
  ifButtonOnFocusLevelOne: Boolean,
});

const buttonFocus = useTemplateRef("button-focus");

onMounted(() => {
  if (props.ifButtonOnFocusLevelOne === true) {
    buttonFocus.value.focus();
  }
});
</script>

<template>
  <div class="tlo-level1" role="img" aria-label="Wybór poziomu">
    <h1 class="sr-only">Wybór poziomu</h1>
  </div>

  <img
    src="../assets/poziom1.png"
    class="level-button-latwy my-button"
    ref="button-focus"
    @click="$emit('wybor-levelu1')"
    @keydown.enter="$emit('wybor-levelu1-focus')"
    role="button"
    tabindex="0"
    aria-label="Przycisk - wybierz poziom 1"
  />

  <img
    src="../assets/poziom2klodka.png"
    class="level-button-trudny"
    role="button"
    aria-disabled="true"
    disabled
    tabindex="0"
    aria-label="Przycisk - wybierz poziom 2 zablokowane"
  />
</template>

<style scoped>
.tlo-level1 {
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

.title {
  font-size: 5.3em;
  font-style: bold;
  font-weight: 700;
  font-family: "Proxima Nova", sans-serif;
  position: absolute;
  top: 100px;
  left: 1050px;
}

.level-button-latwy {
  width: 421px;
  height: 169px;
  background-size: 421px 169px;
  overflow: visible;
  position: absolute;
  left: 327px;
  top: 439px;
}

.level-button-latwy:focus {
  outline: 5px solid #000000;
  outline-offset: 10px;
}

.level-button-trudny {
  width: 421px;
  height: 169px;
  background-size: 421px 169px;
  overflow: visible;
  position: absolute;
  left: 1137px;
  top: 439px;
}

.level-button-trudny:focus {
  outline: 5px solid #000000;
  outline-offset: 10px;
}

.klodka {
  position: absolute;
  top: 70px;
  margin-left: 20px;
}
</style>
