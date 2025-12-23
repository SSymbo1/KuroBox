<script lang="ts" setup>
import DumpButton from '@/components/component/DumpButton.vue';
import ShareButton from '@/components/component/ShareButton.vue';
import ShareCardView from '@/components/view/ShareCardView.vue';
import { Signal } from '@/utils/enums/signal';

const sharePost = ref(false);

onMounted(() => {
  window.addEventListener(Signal.WINDOW_CLICK, () => {
    sharePost.value = false;
  });
});
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex flex-row gap-2">
      <DumpButton />
      <ShareButton @click="() => { sharePost = !sharePost }" />
    </div>
    <div v-if="sharePost" class="fixed z-9999 top-32">
      <ShareCardView />
    </div>
  </div>
</template>

<style scoped></style>
