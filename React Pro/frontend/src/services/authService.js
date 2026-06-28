import axios from "axios"

const API_URL = "https://api.example.com/auth"

export const authService = {
  register: (data) =>
    axios.post(`${API_URL}/register`, data),

  login: (data) =>
    axios.post(`${API_URL}/login`, data),

  forgotPassword: (email) =>
    axios.post(`${API_URL}/forgot-password`, { email }),

  resetPassword: (token, password) =>
    axios.post(`${API_URL}/reset-password`, { token, password }),
}
