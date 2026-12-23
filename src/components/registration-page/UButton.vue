<template>
  <q-btn
    color="purple"
    :label="label"
    :loading="loading"
    @click="emit('click')" />
</template>

<script setup lang="ts">
defineProps<{
  label: string
  loading?: boolean
}>();

const emit = defineEmits<{
  (name: 'click'): void
}>();
</script>
