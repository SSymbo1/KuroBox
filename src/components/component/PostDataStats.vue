<script lang="ts" setup>
const props = defineProps<{
  icon: string
  data: string
}>();
</script>

<template>
  <div class="flex flex-row gap-0.5">
    <img :src="props.icon">
    <span class="text-sm font-thin">{{ props.data }}</span>
  </div>
</template>

<style scoped></style>
