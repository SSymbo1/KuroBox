<script lang="ts" setup>
import active from '@/assets/image/active.png';
import inactive from '@/assets/image/inactive.png';
import ExtensionControlView from '../view/ExtensionControlView.vue';

const ADSORB_THRESHOLD = 20;
const CLICK_THRESHOLD = 5;
const CONTROL_WIDTH = 256;
const widgetRef = ref<HTMLImageElement | null>(null);
const adsorbState = ref<'left' | 'right' | null>(null);
const clickAdsorbState = ref<'left' | 'right' | null>(null);
const isDragging = ref(false);
const isActive = ref(false);
const isHovered = ref(false);
const widgetPosition = ref<Position>({ left: 50, top: 50 });
const dragOffset = ref<Position>({ left: 0, top: 0 });
const startPosition = ref<Position>({ left: 0, top: 0 });
const maxPosition = ref<Position>({ left: Infinity, top: Infinity });
const activeImage = ref(active);
const inactiveImage = ref(inactive);

const controlViewConfig = computed(() => {
  if (!widgetRef.value) {
    return { position: { left: 0, top: 0 }, direction: 'left' as const };
  }
  const widgetRect = widgetRef.value.getBoundingClientRect();
  const widgetWidth = widgetRect.width;
  const viewportWidth = document.documentElement.clientWidth;
  let leftPosition: number;
  let direction: 'left' | 'right';
  // 根据吸附状态或可用空间决定展开方向和位置
  if (adsorbState.value === 'right') {
    // 右侧吸附时强制向左展开
    leftPosition = widgetPosition.value.left - CONTROL_WIDTH;
    direction = 'right';
  } else if (adsorbState.value === 'left') {
    // 左侧吸附时强制向右展开
    leftPosition = widgetPosition.value.left + widgetWidth;
    direction = 'left';
  } else {
    // 非吸附状态：根据空间自动判断
    const rightAvailableSpace = viewportWidth - (widgetPosition.value.left + widgetWidth);
    if (rightAvailableSpace >= CONTROL_WIDTH) {
      leftPosition = widgetPosition.value.left + widgetWidth;
      direction = 'left';
    } else {
      leftPosition = widgetPosition.value.left - CONTROL_WIDTH;
      direction = 'right';
    }
  }
  // 边界检查
  leftPosition = Math.max(0, Math.min(leftPosition, viewportWidth - CONTROL_WIDTH));
  return {
    position: { left: leftPosition, top: widgetPosition.value.top },
    direction,
  };
});

const transformStyle = computed(() => {
  if (isHovered.value || isActive.value) {
    return 'rotate(0deg)';
  }
  if (adsorbState.value === 'left') {
    return 'rotate(30deg)';
  }
  if (adsorbState.value === 'right') {
    return 'rotate(-30deg)';
  }
  return 'rotate(0deg)';
});

let resizeRAF: number | null = null;
const updateMaxPosition = () => {
  if (resizeRAF) {
    cancelAnimationFrame(resizeRAF);
  }
  resizeRAF = requestAnimationFrame(() => {
    if (!widgetRef.value) {
      return;
    }
    const rect = widgetRef.value.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    maxPosition.value = {
      left: viewportWidth - rect.width,
      top: viewportHeight - rect.height,
    };
  });
};

const applyAdsorb = (positionX: number) => {
  if (!widgetRef.value) {
    return positionX;
  }
  const rect = widgetRef.value.getBoundingClientRect();
  if (positionX <= ADSORB_THRESHOLD) {
    adsorbState.value = 'left';
    return isActive.value ? 0 : -rect.width / 2;
  } else if (positionX >= maxPosition.value.left - ADSORB_THRESHOLD) {
    adsorbState.value = 'right';
    return isActive.value ? maxPosition.value.left : maxPosition.value.left + rect.width / 2;
  } else {
    adsorbState.value = null;
    return Math.max(0, Math.min(maxPosition.value.left, positionX));
  }
};

let dragRAF: number | null = null;
const handleMouseDown = (event: MouseEvent) => {
  isDragging.value = true;
  startPosition.value = { left: event.clientX, top: event.clientY };
  clickAdsorbState.value = adsorbState.value;
  adsorbState.value = null;
  dragOffset.value = {
    left: event.clientX - widgetPosition.value.left,
    top: event.clientY - widgetPosition.value.top,
  };
  event.preventDefault();
  event.stopPropagation();
};

const handleMouseMove = (event: MouseEvent) => {
  if (!isDragging.value) {
    return;
  }
  if (dragRAF) {
    return;
  }
  dragRAF = requestAnimationFrame(() => {
    const newLeft = event.clientX - dragOffset.value.left;
    const newTop = Math.max(0, Math.min(maxPosition.value.top, event.clientY - dragOffset.value.top));
    widgetPosition.value = {
      left: newLeft,
      top: newTop,
    };
    dragRAF = null;
  });
};

const handleMouseUp = () => {
  if (!isDragging.value) {
    return;
  }
  isDragging.value = false;
  widgetPosition.value.left = applyAdsorb(widgetPosition.value.left);
};

const handleClick = (event: MouseEvent) => {
  const distance = Math.sqrt(
    (event.clientX - startPosition.value.left) ** 2
    + (event.clientY - startPosition.value.top) ** 2
  );
  if (distance > CLICK_THRESHOLD) {
    return;
  }
  isActive.value = !isActive.value;
  if (isActive.value && clickAdsorbState.value) {
    if (clickAdsorbState.value === 'left') {
      widgetPosition.value.left = 0;
    } else if (clickAdsorbState.value === 'right') {
      widgetPosition.value.left = maxPosition.value.left;
    }
    adsorbState.value = clickAdsorbState.value;
  } else if (!isActive.value && adsorbState.value) {
    const rect = widgetRef.value!.getBoundingClientRect();
    if (adsorbState.value === 'left') {
      widgetPosition.value.left = -rect.width / 2;
    } else if (adsorbState.value === 'right') {
      widgetPosition.value.left = maxPosition.value.left + rect.width / 2;
    }
  }
  clickAdsorbState.value = null;
};

const handleMouseEnter = () => {
  if (isDragging.value) {
    return;
  }
  isHovered.value = true;
  if (adsorbState.value) {
    if (adsorbState.value === 'left') {
      widgetPosition.value.left = 0;
    } else if (adsorbState.value === 'right') {
      widgetPosition.value.left = maxPosition.value.left;
    }
  }
};

const handleMouseLeave = () => {
  if (isDragging.value) {
    return;
  }
  isHovered.value = false;
  if (adsorbState.value && !isActive.value) {
    const rect = widgetRef.value!.getBoundingClientRect();
    if (adsorbState.value === 'left') {
      widgetPosition.value.left = -rect.width / 2;
    } else if (adsorbState.value === 'right') {
      widgetPosition.value.left = maxPosition.value.left + rect.width / 2;
    }
  }
};

const handleMouseLeaveWindow = (event: MouseEvent) => {
  if (isDragging.value && !event.buttons) {
    handleMouseUp();
  }
};

onMounted(() => {
  updateMaxPosition();
  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);
  document.addEventListener('mouseleave', handleMouseLeaveWindow);
  window.addEventListener('resize', updateMaxPosition);
  window.addEventListener('scroll', updateMaxPosition, { passive: true });
});
onUnmounted(() => {
  if (resizeRAF) {
    cancelAnimationFrame(resizeRAF);
  }
  document.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('mouseup', handleMouseUp);
  document.removeEventListener('mouseleave', handleMouseLeaveWindow);
  window.removeEventListener('resize', updateMaxPosition);
  window.removeEventListener('scroll', updateMaxPosition);
});
</script>

<template>
  <img
    ref="widgetRef"
    :src="isActive ? activeImage : inactiveImage"
    class="fixed w-16 z-9999 cursor-pointer select-none touch-none duration-200 ease-out"
    :class="{ 'transition-none': isDragging }"
    :style="{
      left: `${widgetPosition.left}px`,
      top: `${widgetPosition.top}px`,
      transform: transformStyle,
    }"
    draggable="false"
    @mousedown="handleMouseDown"
    @click="handleClick"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
  <ExtensionControlView
    v-if="isActive"
    :position="controlViewConfig.position"
    :direction="controlViewConfig.direction"
  />
</template>

<style scoped>
img {
  -webkit-user-drag: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}
</style>
