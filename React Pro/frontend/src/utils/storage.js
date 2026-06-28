const AUTH_KEY = "auth_v1"

export const storage = {
  /* ================= SAFE READ ================= */
  getAuth: () => {
    try {
      const raw = localStorage.getItem(AUTH_KEY)
      if (!raw) return null

      const parsed = JSON.parse(raw)

      // Basic validation
      if (!parsed?.token || !parsed?.user) {
        localStorage.removeItem(AUTH_KEY)
        return null
      }

      return parsed
    } catch (err) {
      console.error("Invalid auth storage", err)
      localStorage.removeItem(AUTH_KEY)
      return null
    }
  },

  getUser: () => {
    return storage.getAuth()?.user || null
  },

  getToken: () => {
    return storage.getAuth()?.token || null
  },

  /* ================= SAFE WRITE ================= */
  setAuth: (user, token) => {
    if (!user || !token) return

    const payload = {
      user,
      token,
      createdAt: Date.now(),
    }

    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(payload))
    } catch (err) {
      console.error("Failed to save auth", err)
    }
  },

  /* ================= CLEAR ================= */
  clearAuth: () => {
    localStorage.removeItem(AUTH_KEY)
  },

  /* ================= OPTIONAL ================= */
  isAuthenticated: () => {
    return !!storage.getToken()
  },
}
