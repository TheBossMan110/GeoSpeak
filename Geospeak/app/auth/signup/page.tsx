"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/components/auth-context"
import { SiteHeader } from "@/components/site-header"

export default function SignupPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const router = useRouter()

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email.toLowerCase())
  }

  const validatePassword = (password: string) => {
    return password.length >= 6
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!name || !email || !password) {
      setError("Please fill in all fields")
      setLoading(false)
      return
    }

    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters long")
      setLoading(false)
      return
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address (e.g., user@example.com)")
      setLoading(false)
      return
    }

    if (!validatePassword(password)) {
      setError("Password must be at least 6 characters long")
      setLoading(false)
      return
    }

    try {
      const result = await signup(name.trim(), email.toLowerCase().trim(), password)
      if (result.success) {
        router.push("/")
      } else {
        setError(result.error || "Signup failed. Please try again.")
      }
    } catch (error) {
      setError("Network error. Please check your connection and try again.")
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-animated-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-floating-particles"></div>
      <div className="absolute inset-0 bg-gradient-to-bl from-emerald-600/20 via-transparent to-violet-600/20"></div>

      <SiteHeader />
      <div className="relative flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md animate-bounce-in backdrop-blur-sm bg-white/90 border-0 shadow-2xl">
          <CardHeader className="animate-fade-in-down text-center">
            <CardTitle className="text-3xl font-bold animate-text-shimmer bg-gradient-to-r from-emerald-600 to-violet-600 bg-clip-text text-transparent">
              Join GeoSpeak
            </CardTitle>
            <CardDescription className="text-lg animate-fade-in-up animate-delay-100">
              Create your account to unlock the power of AI translation
            </CardDescription>
          </CardHeader>
          <CardContent className="animate-fade-in-up animate-delay-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 animate-fade-in-left animate-delay-300">
                <Label htmlFor="name" className="text-sm font-semibold">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="input-focus-glow border-2 border-emerald-200 focus:border-emerald-400 h-12"
                  required
                />
              </div>
              <div className="space-y-2 animate-fade-in-right animate-delay-400">
                <Label htmlFor="email" className="text-sm font-semibold">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="input-focus-glow border-2 border-emerald-200 focus:border-emerald-400 h-12"
                  required
                />
              </div>
              <div className="space-y-2 animate-fade-in-left animate-delay-500">
                <Label htmlFor="password" className="text-sm font-semibold">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a secure password (min 6 characters)"
                  className="input-focus-glow border-2 border-emerald-200 focus:border-emerald-400 h-12"
                  required
                />
              </div>
              {error && (
                <Alert variant="destructive" className="animate-bounce-in border-red-300 bg-red-50">
                  <AlertDescription className="text-red-700">{error}</AlertDescription>
                </Alert>
              )}
              <Button
                type="submit"
                className="w-full h-12 btn-ripple bg-gradient-to-r from-emerald-600 to-violet-600 hover:from-emerald-700 hover:to-violet-700 text-white font-semibold text-lg animate-pulse-glow animate-delay-600"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>
            <div className="mt-6 text-center text-sm animate-fade-in-up animate-delay-700">
              <span className="text-gray-600">Already have an account? </span>
              <Link
                href="/auth/login"
                className="text-emerald-600 hover:text-violet-600 font-semibold hover-magnetic transition-all duration-300"
              >
                Sign in here
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
