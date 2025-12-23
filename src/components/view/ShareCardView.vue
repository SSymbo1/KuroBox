<script lang="ts" setup>
import viewIcon from '@/assets/icon/view.svg';
import { generateShareQRCode, writeToClipboard } from '@/utils/share';
import PostDataStats from '../component/PostDataStats.vue';

const shareCardRef: Ref<HTMLElement | null> = ref(null);
const view = ref(viewIcon);
const media: Ref<PostMedia> = ref({
  url: [],
  post: { title: '', createTime: 0, stats: {
    click: 0,
    comment: 0,
    favor: 0,
  } },
  author: { name: '', authorId: '', avatar: '' },
  share: '',
  isVideo: false,
});
const createTimeFormated = computed(() => {
  const date = new Date(media.value.post.createTime * 1000);
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
});
const statisticsFormated = computed(() => {
  const formatNumber = (num: number) => {
    if (num < 1000)
      return num.toString();
    if (num < 1000000)
      return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    return `${(num / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  };
  const stats = media.value.post.stats;
  return {
    click: formatNumber(stats.click),
    comment: formatNumber(stats.comment),
    favor: formatNumber(stats.favor),
  };
});

onMounted(async () => {
  media.value = await storage.getItem('local:post') as PostMedia;
  if (media.value.share && shareCardRef.value) {
    media.value.share = await generateShareQRCode(media.value.share);
    await nextTick();
    const images = shareCardRef.value.querySelectorAll('img');
    await Promise.all(
      Array.from(images).map(
        img => new Promise((resolve) => {
          if (img.complete)
            resolve(null);
          else img.onload = img.onerror = () => resolve(null);
        })
      )
    );
    await writeToClipboard(shareCardRef.value);
  }
});
</script>

<template>
  <div
    ref="shareCardRef"
    class="flex-1 w-64 py-1.5 px-1.5 flex flex-col gap-1.5 items-center justify-center bg-white"
  >
    <!-- 帖子封面，标题，数据 -->
    <div class="flex flex-col">
      <img :src="media.url[0]" class="w-64 h-32 object-cover">
      <h1 class="text-lg text-center font-bold">
        {{ media.post.title }}
      </h1>
      <div class="flex flex-row gap-1.5 justify-center">
        <PostDataStats :data="createTimeFormated" :icon="view" />
      </div>
      <div class="flex flex-row justify-center gap-1.5">
        <PostDataStats :data="statisticsFormated.click" :icon="view" />
        <PostDataStats :data="statisticsFormated.favor" :icon="view" />
        <PostDataStats :data="statisticsFormated.comment" :icon="view" />
      </div>
    </div>
    <!-- 作者信息 -->
    <div class="flex flex-row gap-1.5">
      <img :src="media.author.avatar" class="w-16 rounded-full overflow-hidden">
      <div class="flex flex-col justify-center">
        <h2 class="text-sm font-black">
          {{ media.author.name }}
        </h2>
        <span class="text-xs font-light">{{ media.author.authorId }}</span>
      </div>
    </div>
    <!-- 分享链接形成的二维码 -->
    <div class="flex flex-col justify-center items-center">
      <img :src="media.share" class="w-32">
      <span class="text-xs font-light">{{ `使用小黑盒App扫描二维码即可跳转` }}</span>
    </div>
  </div>
</template>

<style></style>
