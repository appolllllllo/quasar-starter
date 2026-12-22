<template>
  <q-input
  square outlined
  color="purple"
  :model-value="firstName"
  :placeholder="firstNamePlaceholder"
  @update:model-value="emit('update:firstName', $event)"
  />
  <q-input
  square outlined
  color="purple"
  :model-value="lastName"
  :placeholder="lastNamePlaceholder"
  @update:model-value="emit('update:lastName', $event)"
  />
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  firstName?: string;
  lastName?: string;
  firstNamePlaceholder?: string;
  lastNamePlaceholder?: string;
}>(), {
  firstName: '',
  lastName: '',
  firstNamePlaceholder: '',
  lastNamePlaceholder: ''
});

const emit = defineEmits<{
  (name: 'update:firstName', value: string): void,
  (name: 'update:lastName', value: string): void
  }>();
</script>
