<script setup lang="ts">
import { ref } from 'vue'
import UButton from '@/components/registration-page/UButton.vue'
import UModal from '@/components/registration-page/UModal.vue'
import UInput from '@/components/registration-page/UInput.vue'
import UForm from '@/components/registration-page/UForm.vue'
import UserName from '@/components/registration-page/UserName.vue'

import { api } from '@/boot/axios'

interface UserData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

const isModalOpen = ref(false);
const isDataSaved = ref(false);

const formData = ref<UserData>({
  firstName: '',
  lastName: '',
  phone: '',
  email: ''
});

const savedData = ref<UserData>({
  firstName: '',
  lastName: '',
  phone: '',
  email: ''
});

function openModal() {
  isModalOpen.value = true;
}

const isLoading = ref(false);

async function saveData() {
  isLoading.value = true;
  try {
    // await new Promise(resolve => setTimeout(resolve, 1500));
    // await fetch('/sign-up');

    /* await fetch('/sign-up', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firstName: formData.value.firstName,
        lastName: formData.value.lastName,
        phone: formData.value.phone,
        email: formData.value.email
      })
    }) */

    await api.post('/sign-up', {
        firstName: formData.value.firstName,
        lastName: formData.value.lastName,
        phone: formData.value.phone,
        email: formData.value.email
    })

    savedData.value = { ...formData.value };
    isDataSaved.value = true;
    formData.value = { firstName: '', lastName: '', phone: '', email: '' };
    isModalOpen.value = false;
  }
  catch (error) {
    console.log('Произошла ошибка: ', error);
  }
  finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="flex flex-center" style="min-height: 100vh;">
    <div class="content-wrapper">

      <div v-if="isDataSaved" class="user-data">
        <p><strong>Имя:</strong> {{ savedData.firstName }}</p>
        <p><strong>Фамилия:</strong> {{ savedData.lastName }}</p>
        <p><strong>Телефон:</strong> {{ savedData.phone }}</p>
        <p><strong>Email:</strong> {{ savedData.email }}</p>
      </div>

      <UButton label="Зарегистрироваться" @click="openModal" />
    </div>

    <UModal v-model="isModalOpen" title="Регистрация">
      <UForm>
        <UserName
        v-model:first-name="formData.firstName"
        first-name-placeholder="Имя"

        v-model:last-name="formData.lastName"
        last-name-placeholder="Фамилия"
        />
        <UInput v-model="formData.phone" placeholder="Телефон" />
        <UInput v-model="formData.email" placeholder="Email" />
      </UForm>

      <div class="q-mt-md">
        <UButton :loading="isLoading" label="Сохранить" @click="saveData" />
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
