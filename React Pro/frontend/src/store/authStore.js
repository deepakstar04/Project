import { create } from "zustand"
import { authService } from "../services/authService"
import { storage } from "../utils/storage"

const useAuthStore = create((set) => ({
  user: storage.getUser(),
  token: storage.getToken(),
  isAuthenticated: !!storage.getToken(),
  loading: false,
  error: null,

  /* ================= REGISTER ================= */
  register: async (formData) => {
    set({ loading: true, error: null })
    try {
      const { data } = await authService.register(formData)

      storage.setAuth(data.user, data.token)

      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        loading: false,
      })
    } catch (err) {
      set({
        error: err.response?.data?.message || "Registration failed",
        loading: false,
      })
    }
  },

  /* ================= LOGIN ================= */
  login: async (credentials) => {
    set({ loading: true, error: null })
    try {
      const { data } = await authService.login(credentials)

      storage.setAuth(data.user, data.token)

      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        loading: false,
      })
    } catch (err) {
      set({
        error: err.response?.data?.message || "Login failed",
        loading: false,
      })
    }
  },

  /* ================= LOGOUT ================= */
  logout: () => {
    storage.clearAuth()
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    })
  },

  /* ================= FORGOT PASSWORD ================= */
  forgotPassword: async (email) => {
    set({ loading: true, error: null })
    try {
      await authService.forgotPassword(email)
      set({ loading: false })
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to send reset email",
        loading: false,
      })
    }
  },

  /* ================= RESET PASSWORD ================= */
  resetPassword: async (token, newPassword) => {
    set({ loading: true, error: null })
    try {
      await authService.resetPassword(token, newPassword)
      set({ loading: false })
    } catch (err) {
      set({
        error: err.response?.data?.message || "Password reset failed",
        loading: false,
      })
    }
  },
}))

export default useAuthStore
