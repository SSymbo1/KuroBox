<script lang="ts" setup>
import download from '@/assets/icon/download.svg';
import { Signal } from '@/utils/enums/signal';
import FiledsetLabel from '../component/FiledsetLabel.vue';
import ToggleControl from '../component/ToggleControl.vue';

const props = defineProps<{
  position: Position
  direction?: 'left' | 'right'
}>();
const image = ref(download);

const downloadHeyboxEmoji = () => {
  window.dispatchEvent(new CustomEvent(Signal.EVENT_BRIDGE, {
    detail: { type: Signal.DOWNLOAD_EMOJI, data: {} },
    bubbles: true,
  }));
};
</script>

<template>
  <div
    class="fixed h-96 w-64 z-9999 bg-[#313131] rounded-xl shadow-lg p-4" :style="{
      left: `${props.position.left}px`,
      top: `${props.position.top}px`,
    }"
  >
    <!-- 气泡箭头 -->
    <div v-if="props.direction === 'left'" class="arrow arrow-left" />
    <div v-if="props.direction === 'right'" class="arrow arrow-right" />
    <slot>
      <FiledsetLabel legend-name="主题">
        <ToggleControl :is-checked="false" />
        {{ `开启暗色模式` }}
      </FiledsetLabel>
      <FiledsetLabel legend-name="功能">
        <ToggleControl :is-checked="false" />
        {{ `启用回到顶部刷新` }}
      </FiledsetLabel>
      <FiledsetLabel legend-name="其他功能">
        <button class="btn btn-block" @click="downloadHeyboxEmoji">
          <img :src="image" class="w-4">
          {{ `导出小黑盒表情` }}
        </button>
      </FiledsetLabel>
    </slot>
  </div>
</template>

<style scoped>
/* 气泡箭头基础样式 */
.arrow {
  position: absolute;
  top: 20px;
  width: 0;
  height: 0;
  border-style: solid;
}

/* 左箭头：面板在图标右侧时使用 */
.arrow-left {
  left: -8px;
  border-width: 8px 8px 8px 0;
  border-color: transparent #313131 transparent transparent;
}

/* 右箭头：面板在图标左侧时使用 */
.arrow-right {
  right: -8px;
  border-width: 8px 0 8px 8px;
  border-color: transparent transparent transparent #313131;
}
</style>
