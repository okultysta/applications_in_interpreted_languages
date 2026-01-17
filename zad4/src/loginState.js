import { reactive } from 'vue'

export const authState = reactive({
  isLoggedIn: !!localStorage.getItem('access_token'),
  role: Number(localStorage.getItem('role')) || null
})

export const login = (roleId, token, refreshToken) => {
  localStorage.setItem('role', roleId)
  localStorage.setItem('access_token', token)
  localStorage.setItem('refresh_token', refreshToken)

  authState.isLoggedIn = true
  authState.role = roleId
}

export const logout = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('roleId')

  authState.isLoggedIn = false
  authState.role = null
}