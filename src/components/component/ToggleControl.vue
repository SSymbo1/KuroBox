<script lang="ts" setup>
const props = defineProps<{
  isChecked: boolean
}>();
const emit = defineEmits<{
  (e: 'update:isChecked', value: boolean): void
}>();

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target) {
    emit('update:isChecked', target.checked);
  }
};
</script>

<template>
  <input
    type="checkbox"
    :checked="props.isChecked"
    class="toggle
        border-gray-600 bg-gray-400 text-gray-800
        checked:border-green-600 checked:bg-green-400 checked:text-green-800"
    @change="handleChange"
  >
</template>

<style scoped></style>
