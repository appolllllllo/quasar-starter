<template>
  <q-input square outlined
    color="purple"
    :model-value="modelValue"
    :placeholder="placeholder"
    @update:model-value="emit('update:model-value', $event)"
  />
</template>

<script setup lang="ts">
defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:model-value']);
</script>
