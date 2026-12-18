<template>
  <q-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:model-value', $event)"
  >
    <q-card
    style="min-width: 350px">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6">{{ title }}</div>
        <q-space />
        <q-btn color="purple" icon="close" flat round dense v-close-popup />
      </q-card-section>

      <q-card-section>
        <slot />
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:model-value']);
</script>
