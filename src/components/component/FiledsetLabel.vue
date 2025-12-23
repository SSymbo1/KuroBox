<script lang="ts" setup>
const props = defineProps<{
  legendName: string
  labelFlexDirection?: string
}>();
</script>

<template>
  <fieldset class="fieldset bg-[#484e53] border-white rounded-box w-56 border p-4">
    <legend class="fieldset-legend text-white">
      {{ props.legendName }}
    </legend>
    <label class="label text-white">
      <slot />
    </label>
  </fieldset>
</template>

<style scoped></style>
