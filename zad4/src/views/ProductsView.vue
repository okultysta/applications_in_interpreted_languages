<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api/axios'
import { cart } from '../cartConfig'

const products = ref([])
const categories = ref([])
const filterName = ref('')
const filterCategory = ref('')


onMounted(async () => {
  products.value = (await api.get('/products')).data
  categories.value = (await api.get('/categories')).data
})

const filtered = computed(() =>
  products.value.filter(p =>
    p.name.toLowerCase().includes(filterName.value.toLowerCase()) &&
    (!filterCategory.value || p.categoryId === filterCategory.value)
  )
)

const getCategoryName = (id) => {
  const cat = categories.value.find(c => c.categoryId === id)
  return cat ? cat.name : ''
}

const addToCart = product => {
  const existing = cart.value.find(i => i.productId  === product.productId )
  existing ? existing.qty++ : cart.value.push({ ...product, qty: 1 })
}
</script>

<template>
  <div class="container">
    <h3>Produkty</h3>

    <input class="form-control mb-2" placeholder="Filtruj nazwę" v-model="filterName" />
    <select class="form-select mb-3" v-model="filterCategory">
      <option value="">Wszystkie kategorie</option>
      <option v-for="c in categories" :value="c.categoryId">{{ c.name }}</option>
    </select>

    <table class="table table-striped">
      <thead>
        <tr><th>Nazwa</th><th>Opis</th><th>Kategoria</th><th>Cena</th></tr>
      </thead>
      <tbody>
        <tr v-for="p in filtered" :key="p.productId">
          <td>{{ p.name }}</td>
          <td v-html="p.description"></td>
          <td>{{ getCategoryName(p.categoryId) }}</td>
          <td>{{ p.unitPrice }} zł</td>
          <td>
            <button class="btn btn-success btn-sm" @click="addToCart(p)">
              Kup
            </button>
          </td>
          <td> <!--td v-if="authState.roleId === 2" --> <!-- /admin/products/${p.productId}/edit -->
            <router-link
              :to="`/products/${p.productId}/edit`"
              class="btn btn-sm btn-warning"
            >
              Edytuj
            </router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
