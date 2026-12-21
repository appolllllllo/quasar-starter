<template>
  <q-input square outlined
    color="purple"
    :model-value="modelValue"
    :placeholder="placeholder"
    @update:model-value="emit('update:model-value', $event)"
  />
</template>

<script setup lang="ts">
withDefaults(defineProps<{
    modelValue?: string;
    placeholder?: string;
}>(), {
  modelValue: '',
  placeholder: ''
});

const emit = defineEmits<{(event: 'update:model-value', value: string | number | null): void}>();
</script>
