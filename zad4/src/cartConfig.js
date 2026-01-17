import { ref, watch } from 'vue'

export const cart = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

// zapis do localStorage przy zmianach
watch(cart, (newCart) => {
  localStorage.setItem('cart', JSON.stringify(newCart))
}, { deep: true })