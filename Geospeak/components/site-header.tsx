"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-context"
import { User, LogOut, History, Settings, BarChart3, Menu, X } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

export function SiteHeader() {
  const { user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold text-violet-600 hover:text-violet-700 transition-colors duration-300 hover-scale"
          >
            GeoSpeak
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/translate"
              className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 relative group"
            >
              Translate
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/features"
              className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 relative group"
            >
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 relative group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {user && (
              <Link
                href="/settings"
                className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 relative group flex items-center gap-1"
              >
                <Settings className="h-4 w-4" />
                Settings
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            )}

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 hover-lift transition-all duration-300"
                  >
                    <User className="h-4 w-4" />
                    {user.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 animate-fade-in-up">
                  <DropdownMenuItem asChild>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 cursor-pointer hover:bg-violet-50 transition-colors duration-200"
                    >
                      <BarChart3 className="h-4 w-4 text-violet-600" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 cursor-pointer hover:bg-violet-50 transition-colors duration-200"
                    >
                      <User className="h-4 w-4 text-blue-600" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link
                      href="/history"
                      className="flex items-center gap-2 cursor-pointer hover:bg-violet-50 transition-colors duration-200"
                    >
                      <History className="h-4 w-4 text-orange-600" />
                      History
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="flex items-center gap-2 cursor-pointer hover:bg-red-50 text-red-600 transition-colors duration-200"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="sm" className="hover-scale transition-all duration-300">
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild size="sm" className="hover-lift transition-all duration-300">
                  <Link href="/auth/signup">Sign Up</Link>
                </Button>
              </div>
            )}
          </nav>

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden hover-scale transition-all duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t animate-fade-in-down">
            <nav className="flex flex-col gap-3 pt-4">
              <Link
                href="/translate"
                className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Translate
              </Link>
              <Link
                href="/features"
                className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>

              {user ? (
                <>
                  <div className="border-t pt-3 mt-2">
                    <p className="text-xs font-medium text-muted-foreground mb-2 px-3">Account</p>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <BarChart3 className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center gap-2 text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                    <Link
                      href="/history"
                      className="flex items-center gap-2 text-sm font-medium hover:text-violet-600 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-violet-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <History className="h-4 w-4" />
                      History
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        logout()
                        setMobileMenuOpen(false)
                      }}
                      className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors duration-300 py-2 px-3 rounded-lg hover:bg-red-50 w-full justify-start mt-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  </div>
                </>
              ) : (
                <div className="border-t pt-3 mt-2 flex flex-col gap-2">
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="justify-start"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Link href="/auth/login">Login</Link>
                  </Button>
                  <Button asChild size="sm" className="justify-start" onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/auth/signup">Sign Up</Link>
                  </Button>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
