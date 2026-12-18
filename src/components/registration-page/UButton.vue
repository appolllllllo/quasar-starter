<template>
  <q-btn
    color="purple" :label="label" @click="emit('click')" />
</template>

<script setup lang="ts">
defineProps({
  label: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['click']);
</script>
