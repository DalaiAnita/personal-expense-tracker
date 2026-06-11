import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const api = axios.create({ baseURL: API_URL, timeout: 6000 })

export async function login(email, password) {
  const response = await api.get('/users', {
    params: {
      email,
      password,
    },
  })

  const [user] = response.data

  if (!user) {
    throw new Error('Email or password is incorrect')
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  }
}
