<script lang="ts" setup>
import github from '@/assets/icon/github.svg';
import title from '@/assets/image/title.png';

const titleImage = ref(title);
const githubImage = ref(github);
const emojiArray = ref<Emoji[]>([]);
const projVersion = __VERSION__;
const projName = __NAME__;
const projHomepage = __HOMEPAGE__;

const changeTitleImageRandom = () => {
  if (emojiArray.value.length === 0) {
    return;
  }
  const randomIndex = Math.floor(Math.random() * emojiArray.value.length);
  titleImage.value = emojiArray.value[randomIndex].img;
};
const goToLocationPage = (path: string) => {
  window.open(path, '_blank', 'noopener,noreferrer');
};

onMounted(async () => {
  const emoji = await storage.getItem('local:emoji');
  emojiArray.value = emoji as Emoji[];
  changeTitleImageRandom();
});
</script>

<template>
  <div class="h-72 w-56 flex flex-col gap-1 justify-center items-center">
    <img :src="titleImage" class="w-32 cursor-pointer" @click="changeTitleImageRandom">
    <h1 class="font-bold text-base">
      {{ projName }}
    </h1>
    <p class="font-bold">
      {{ `v${projVersion}` }}
    </p>
    <button class="btn btn-soft mt-1" @click="goToLocationPage(projHomepage)">
      <img :src="githubImage" class="w-4">
      {{ `GitHub Page` }}
    </button>
  </div>
</template>

<style scoped></style>
