<script setup>
import { ref, computed } from 'vue'
import api from '../api/axios'
import { cart } from '../cartConfig'

const user = ref({ name: '', email: '', phone: '' })
const error = ref('')

const total = computed(() =>
  cart.value.reduce((s, i) => s + i.qty * i.unitPrice, 0)
)

const removeFromCart = (productId) => {
  cart.value = cart.value.filter(item => item.productId !== productId)
}

const submitOrder = async () => {
  try {
    await api.post('/orders', {
      user: user.value,
      items: cart.value.map(i => ({
        productId: i.productId,
        quantity: i.qty
      }))
    })
    cart.value = []
  } catch (e) {
    error.value = e.response.data.message
  }
}
</script>

<template>
  <div class="container">
    <h3>Zamówienie</h3>

    <table class="table">
      <tr v-for="i in cart">
        <td>{{ i.name }}</td>
        <td>{{i.unitPrice}} x </td>
        <td>
          <input type="number" v-model="i.qty" min="1" @blur="i.qty = Math.max(1, i.qty)" class="form-control" />
        </td>
        <td> = {{ i.qty * i.unitPrice }} zł</td>
        <td> 
          <button class="btn btn-danger btn-sm" @click="removeFromCart(i.productId)">
           usuń 
          </button> 
        </td>
      </tr>
    </table>

    <h4>Suma: {{ total }} zł</h4>

    <input class="form-control mb-2" placeholder="Nazwa" v-model="user.name" />
    <input class="form-control mb-2" placeholder="Email" v-model="user.email" />
    <input class="form-control mb-2" placeholder="Telefon" v-model="user.phone" />

    <button class="btn btn-primary" @click="submitOrder">
      Złóż zamówienie
    </button>

    <div class="text-danger mt-2">{{ error }}</div>
  </div>
</template>
