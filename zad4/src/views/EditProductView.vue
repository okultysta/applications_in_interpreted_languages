<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api/axios'

const route = useRoute()
const router = useRouter()
const seoLoading = ref(false)

const productId = route.params.id

const product = ref(null)
const categories = ref([])

const form = ref({
  name: '',
  description: '',
  categoryId: '',
  unitPrice: '',
  unitWeight: ''
})

const error = ref({
  name: '',
  description: '',
  price: '',
  weight: ''
})

const loading = ref(false)

const isValid = computed(() => {
  return (
    !error.value.price && 
    !error.value.weight &&
    !error.value.name &&
    !error.value.description
  )
})

/* ===== WALIDACJA ===== */
const validateForm = () => {
  const priceValid = validatePrice()
  const weightValid = validateWeight()
  const nameValid = validateName()
  const descriptionValid = validateDescription()

  return (priceValid && weightValid && nameValid && descriptionValid)
}

const validateName = () => {
  if (!form.value.name || form.value.name.trim().length < 3) {
    error.value.name = 'Nazwa musi mieć co najmniej 3 znaki'
    return false
  }

  error.value.name = ''
  return true
}

const validateDescription = () => {
  if (!form.value.description || form.value.description.trim().length < 10) {
    error.value.description = 'Opis musi mieć co najmniej 10 znaków'
    return false
  }

  error.value.description = ''
  return true
}

const validatePrice = () => {
  const value = Number(form.value.unitPrice)

  if (value <= 0) {
    error.value.price = 'Cena musi być większa od 0'
    return false
  }

  if (!value) {
    error.value.price = 'Cena jest wymagana'
    return false
  }

  if (isNaN(value)) {
    error.value.price = 'Cena musi być liczbą'
    return false
  }

  error.value.price = ''
  return true
}

const validateWeight = () => {
  const value = Number(form.value.unitWeight)

  if (value <= 0) {
    error.value.weight = 'Waga musi być większa od 0'
    return false
  }

  if (!value) {
    error.value.weight = 'Waga jest wymagana'
    return false
  }

  if (isNaN(value)) {
    error.value.weight = 'Waga musi być liczbą'
    return false
  }

  error.value.weight = ''
  return true
}

/* ===== POBRANIE DANYCH ===== */
onMounted(async () => {
  try {
    const [productRes, categoriesRes] = await Promise.all([
      api.get(`/products/${productId}`),
      api.get('/categories')
    ])

    product.value = productRes.data
    categories.value = categoriesRes.data

    form.value = {
      name: product.value.name,
      description: product.value.description,
      categoryId: product.value.categoryId,
      unitPrice: product.value.unitPrice,
      unitWeight: product.value.unitWeight
    }
  } catch (e) {
    error.value = 'Nie udało się pobrać danych produktu'
  }
})

/* ===== ZAPIS ===== */
const submit = async () => {
  if (!validateForm()) return

  loading.value = true
  error.value = ''

  try {
    await api.put(`/products/${productId}`, {
      name: form.value.name,
      description: form.value.description,
      categoryId: Number(form.value.categoryId),
      unitPrice: Number(form.value.unitPrice),
      unitWeight: Number(form.value.unitWeight)
    })

    router.push('/products')
  } catch (e) {
    error.value =
      e.response?.data?.message ||
      'Błąd zapisu produktu'
  } finally {
    loading.value = false
  }
}

/* ===== Generowanie Opisu ===== */
const generateSeoDescription = async () => {
  seoLoading.value = true

  try {
    const res = await api.get(`/products/${productId}/seo-description`)

    const extractedDescription =
      extractDescriptionFromSeoHtml(res.data)

    if (!extractedDescription) {
      throw new Error('Brak opisu w SEO')
    }

    form.value.description = extractedDescription
    validateDescription()
  } catch (e) {
    error.value.description =
      'Nie udało się pobrać opisu SEO'
  } finally {
    seoLoading.value = false
  }
}

const extractDescriptionFromSeoHtml = (html) => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')

  const metaDesc = doc.querySelector('meta[name="description"]')
  if (metaDesc?.content) {
    return metaDesc.content
  }

  const jsonLd = doc.querySelector('script[type="application/ld+json"]')
  if (jsonLd) {
    try {
      const data = JSON.parse(jsonLd.textContent)
      return data.description || ''
    } catch (e) {
      return ''
    }
  }

  return ''
}

</script>

<template>
  <div class="container col-md-6">
    <h3>Edytuj produkt</h3>

    <div class="mb-3">
      <label class="form-label">Nazwa</label>
      <input
        type="text"
        class="form-control"
        v-model="form.name"
        @blur="validateName"
        :class="{ 'is-invalid': error.name }"
      />
    </div>

    <div class="mb-3">
      <label class="form-label d-flex justify-content-between align-items-center">
        <span>Opis</span>

        <button
          type="button"
          class="btn btn-outline-secondary btn-sm"
          :disabled="seoLoading"
          @click="generateSeoDescription"
        >
          {{ seoLoading ? 'Generowanie...' : 'Wygeneruj opis SEO' }}
        </button>
      </label>

      <textarea
        class="form-control"
        rows="4"
        v-model="form.description"
        @blur="validateDescription"
        :class="{ 'is-invalid': error.description }"
      ></textarea>
    </div>

    <div v-if="product">
      <div class="mb-3">
        <label class="form-label">Kategoria</label>
        <select
          class="form-select"
          v-model="form.categoryId"
        >
          <option disabled value="">Wybierz kategorię</option>
          <option
            v-for="c in categories"
            :key="c.categoryId"
            :value="c.categoryId"
          >
            {{ c.name }}
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label class="form-label">Cena (zł)</label>
        <input
          type="number"
          class="form-control"
          :class="{ 'is-invalid': error.price }"
          v-model.number="form.unitPrice"
          min="1"
          @blur="validatePrice"
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Waga (kg)</label>
        <input
          type="number"
          class="form-control"
          :class="{ 'is-invalid': error.weight }"
          v-model.number="form.unitWeight"
          step="0.01"
          min="0.01"
          @blur="validateWeight"
        />
      </div>

      <button
        class="btn btn-primary"
        :disabled="!isValid || loading"
        @click="submit"
      >
        Zapisz zmiany
      </button>
    </div>

    <div v-if="error.name" class="alert alert-danger">
      {{ error.name }}
    </div>

    <div v-if="error.description" class="alert alert-danger">
      {{ error.description }}
    </div>

    <div v-if="error.weight" class="alert alert-danger">
      {{ error.weight }}
    </div>

    <div v-if="error.price" class="alert alert-danger">
      {{ error.price }}
    </div>

  </div>
</template>

