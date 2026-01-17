<template>
  <div class="container mt-4">
    <nav v-if="authState.isLoggedIn" class="mb-4">
      <router-link to="/products" class="me-3">Produkty</router-link>
      <router-link to="/myCart">Mój koszyk</router-link>
      <button class="btn btn-outline-danger btn-sm" @click="logout">
        Wyloguj
      </button>
    </nav>

    <router-view />

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { authState, logout as logoutStore } from './loginState'

const router = useRouter()

const logout = () => {
  logoutStore()
  router.push('/login')
}
</script>
