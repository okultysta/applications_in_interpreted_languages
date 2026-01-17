<script setup>
import { ref } from 'vue'
import api from '../api/axios'
import { useRouter } from 'vue-router'
import { login } from '../loginState'

const username = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

const submit = async () => {
  try {
    const res = await api.post('/auth/login', {
      username: username.value,
      password: password.value
    })

    login(res.data.roleId, res.data.token, res.data.refreshToken)
    router.push('/products')

  } catch (e) {
    error.value =
      e.response?.data?.message ||
      'Błąd połączenia z serwerem'
  }
}
</script>

<template>
  <div class="container col-md-4 mt-5">
    <h3>Logowanie</h3>
    <input class="form-control mb-2" placeholder="login" v-model="username" />
    <input class="form-control mb-2" type="password" placeholder="Hasło" v-model="password" />
    <button class="btn btn-primary w-100" @click="submit">Zaloguj</button>
    <div class="text-danger mt-2">{{ error }}</div>
  </div>
</template>
