<script lang="ts" setup>
import share from '@/assets/icon/share.svg';

const image = ref(share);
</script>

<template>
  <button id="kuro-share" class="btn btn-square btn-xs">
    <img :src="image" class="w-8">
  </button>
</template>

<style scoped></style>
