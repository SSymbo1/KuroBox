<script lang="ts" setup>
import download from '@/assets/icon/download.svg';
import { Signal } from '@/utils/enums/signal';

const image = ref(download);

const downloadHeyboxPostMedia = () => {
  window.dispatchEvent(new CustomEvent(Signal.EVENT_BRIDGE, {
    detail: { type: Signal.DOWNLOAD_POST_MEDIA, data: {} },
    bubbles: true,
  }));
};
</script>

<template>
  <button class="btn btn-square btn-xs" @click="downloadHeyboxPostMedia">
    <img :src="image" class="w-8">
  </button>
</template>

<style scoped></style>
