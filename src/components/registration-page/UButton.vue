<template>
  <q-btn
    color="purple" :label="label" @click="emit('click')" />
</template>

<script setup lang="ts">
defineProps<{
  label: string
}>();

const emit = defineEmits<{
  (name: 'click'): void
}>();
</script>
