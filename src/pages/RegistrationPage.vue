<script setup lang="ts">
import { ref } from 'vue'
import UButton from '@/components/registration-page/UButton.vue'
import UModal from '@/components/registration-page/UModal.vue'
import UInput from '@/components/registration-page/UInput.vue'
import UForm from '@/components/registration-page/UForm.vue'

interface UserData {
  name: string;
  phone: string;
  email: string;
}

const isModalOpen = ref(false);
const isDataSaved = ref(false);

const formData = ref<UserData>({
  name: '',
  phone: '',
  email: ''
});

const savedData = ref<UserData>({
  name: '',
  phone: '',
  email: ''
});

function openModal() {
  isModalOpen.value = true;
};

function saveData() {
  savedData.value = { ...formData.value };
  isDataSaved.value = true;
  formData.value = { name: '', phone: '', email: '' };
  isModalOpen.value = false;
};
</script>

<template>
  <div class="flex flex-center" style="min-height: 100vh;">
    <div class="content-wrapper">

      <div v-if="isDataSaved" class="user-data">
        <p><strong>ФИО:</strong> {{ savedData.name }}</p>
        <p><strong>Телефон:</strong> {{ savedData.phone }}</p>
        <p><strong>Email:</strong> {{ savedData.email }}</p>
      </div>

      <UButton label="Зарегистрироваться" @click="openModal" />
    </div>

    <UModal v-model="isModalOpen" title="Регистрация">
      <UForm>
        <UInput v-model="formData.name" placeholder="ФИО" />
        <UInput v-model="formData.phone" placeholder="Телефон" />
        <UInput v-model="formData.email" placeholder="Email" />
      </UForm>

      <div class="q-mt-md">
        <UButton label="Сохранить" @click="saveData" />
      </div>
    </UModal>

  </div>
</template>

<style scoped>
.content-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}

.user-data {
  background: #f5f5f5;
  padding: 16px;
  border-radius: 8px;
  min-width: 300px;
}
</style>
