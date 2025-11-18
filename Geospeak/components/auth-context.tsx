"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  createdAt: string
  phone?: string
  country?: string
  language?: string
  bio?: string
  lastLogin?: string
  avatarUrl?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const checkAuth = () => {
    try {
      const userData = localStorage.getItem("geospeak_user")
      if (userData) {
        setUser(JSON.parse(userData))
      }
    } catch (error) {
      console.error("Auth check failed:", error)
      localStorage.removeItem("geospeak_user")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkAuth()
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const storedUsers = JSON.parse(localStorage.getItem("geospeak_users") || "[]")
      const user = storedUsers.find((u: any) => u.email === email.toLowerCase().trim())

      if (!user) {
        return {
          success: false,
          error: "No account found with this email address. Please check your email or sign up for a new account.",
        }
      }

      if (user.password !== password) {
        return {
          success: false,
          error: "Incorrect password. Please check your password and try again.",
        }
      }

      // Update last login
      user.lastLogin = new Date().toISOString()
      const updatedUsers = storedUsers.map((u: any) => (u.id === user.id ? user : u))
      localStorage.setItem("geospeak_users", JSON.stringify(updatedUsers))

      // Set current user
      const { password: _, ...userWithoutPassword } = user
      localStorage.setItem("geospeak_user", JSON.stringify(userWithoutPassword))
      setUser(userWithoutPassword)

      return { success: true }
    } catch (error) {
      console.error("Login failed:", error)
      return {
        success: false,
        error: "Login failed. Please try again.",
      }
    }
  }

  const signup = async (
    name: string,
    email: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!name.trim()) {
        return { success: false, error: "Full name is required" }
      }
      if (!email.trim()) {
        return { success: false, error: "Email address is required" }
      }
      if (!password) {
        return { success: false, error: "Password is required" }
      }

      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
      if (!emailRegex.test(email.trim())) {
        return { success: false, error: "Please enter a valid email address" }
      }

      if (password.length < 6) {
        return { success: false, error: "Password must be at least 6 characters long" }
      }

      const normalizedEmail = email.toLowerCase().trim()

      const storedUsers = JSON.parse(localStorage.getItem("geospeak_users") || "[]")
      const existingUser = storedUsers.find((u: any) => u.email === normalizedEmail)

      if (existingUser) {
        return {
          success: false,
          error: "This email address is already registered. Please use a different email or try logging in.",
        }
      }

      // Create new user
      const newUser = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: name.trim(),
        email: normalizedEmail,
        password: password,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      }

      // Save to localStorage
      storedUsers.push(newUser)
      localStorage.setItem("geospeak_users", JSON.stringify(storedUsers))

      // Set current user (without password)
      const { password: _, ...userWithoutPassword } = newUser
      localStorage.setItem("geospeak_user", JSON.stringify(userWithoutPassword))
      setUser(userWithoutPassword)

      return { success: true }
    } catch (error) {
      console.error("Signup failed:", error)
      return {
        success: false,
        error: "Signup failed. Please try again.",
      }
    }
  }

  const logout = () => {
    localStorage.removeItem("geospeak_user")
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
