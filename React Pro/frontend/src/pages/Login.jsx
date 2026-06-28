import { useState, useEffect } from "react"
import {Link, useNavigate } from "react-router-dom" // remove for Next.js
import useAuthStore from "@/store/authStore"
import Input from "@/components/common/Input"
import Button from "@/components/common/Button"

export default function Login() {
  const navigate = useNavigate()

  const { login, isAuthenticated, loading, error } = useAuthStore()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  /* ================= HANDLE INPUT ================= */
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(formData)
  }

  /* ================= REDIRECT AFTER LOGIN ================= */
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/feed") // ✅ Redirect to feed page
    }
  }, [isAuthenticated, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center mb-6">
          Sign in
        </h2>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-900 text-white hover:bg-blue-800 transition"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="">
          <p className="text-center text-sm text-gray-600 mt-6">
            Forget password ?{" "}
          <Link
            to="/forget-password"
            className="text-blue-700 hover:underline font-medium"
          >
            Forget Password
          </Link>
          </p>

          <Button
            to="/register"
            variant="outline"
            className="w-full bg-blue-900 text-white hover:bg-blue-800 transition mt-4"
          >
            Sign up
          </Button>
        </div>
      </div>
    </div>
  )
}
