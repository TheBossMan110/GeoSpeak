"use client"

import { SiteHeader } from "@/components/site-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Zap,
  Globe,
  Mic,
  Volume2,
  Database,
  Brain,
  History,
  Shield,
  Smartphone,
  Clock,
  Star,
  Users,
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Translation",
    description:
      "Advanced Gemini AI provides context-aware translations with human-like accuracy across 100+ languages.",
    color: "text-violet-600",
    bgColor: "bg-violet-100",
  },
  {
    icon: Database,
    title: "Vector Database Search",
    description: "Semantic search through translation history using AI embeddings for better context and consistency.",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: Mic,
    title: "Voice Input",
    description: "Speak naturally in any language and get instant transcription with advanced speech recognition.",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Volume2,
    title: "Text-to-Speech",
    description: "Listen to translations with natural-sounding voices in multiple languages and accents.",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    icon: History,
    title: "Smart History",
    description: "Searchable translation history with filters, favorites, and intelligent suggestions.",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    icon: Globe,
    title: "100+ Languages",
    description: "Support for major world languages including regional dialects and specialized terminology.",
    color: "text-teal-600",
    bgColor: "bg-teal-100",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your translations are encrypted and stored securely with optional cloud sync.",
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform",
    description: "Seamless experience across desktop, mobile, and tablet with responsive design.",
    color: "text-indigo-600",
    bgColor: "bg-indigo-100",
  },
  {
    icon: Clock,
    title: "Real-Time Translation",
    description: "Lightning-fast translations with sub-second response times and offline capabilities.",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
]

const stats = [
  { number: "100+", label: "Languages Supported", icon: Globe },
  { number: "1M+", label: "Translations Daily", icon: Zap },
  { number: "50K+", label: "Active Users", icon: Users },
  { number: "99.9%", label: "Uptime", icon: Star },
]

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-violet-400 rounded-full animate-float opacity-60"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-blue-400 rounded-full animate-float-delayed opacity-40"></div>
        <div className="absolute bottom-40 left-20 w-2 h-2 bg-purple-400 rounded-full animate-float opacity-50"></div>
        <div className="absolute bottom-20 right-40 w-4 h-4 bg-indigo-400 rounded-full animate-float-delayed opacity-30"></div>
      </div>

      <SiteHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600 animate-gradient-shift">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.1),transparent)]" />
        <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 border border-white/10 rotate-45 animate-pulse"></div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 text-white">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 animate-text-shimmer">
              Powerful Features for
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 animate-gradient-shift">
                Perfect Translation
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/90 animate-fade-in-up animate-delay-200">
              Discover the advanced capabilities that make GeoSpeak the most intelligent translation platform
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`text-center animate-fade-in-up animate-delay-${(index + 1) * 100} group`}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-violet-100 text-violet-600 mb-4 animate-float group-hover:animate-bounce transition-all duration-300">
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2 animate-scale-in group-hover:text-violet-600 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-text-shimmer">
              Everything You Need for Perfect Translation
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced AI technology meets intuitive design to deliver the most accurate and efficient translation
              experience
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className={`hover-lift animate-fade-in-up animate-delay-${Math.min((index + 1) * 100, 900)} group cursor-pointer transition-all duration-500 hover:shadow-xl hover:shadow-violet-500/20 hover:-translate-y-2 hover:scale-105`}
              >
                <CardContent className="p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${feature.bgColor} ${feature.color} mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 animate-float relative z-10`}
                  >
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-violet-600 transition-colors duration-300 relative z-10">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed relative z-10">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-600 relative overflow-hidden animate-gradient-shift">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-20 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
          <div className="absolute bottom-10 right-20 w-24 h-24 bg-white/10 rounded-full animate-float-delayed"></div>
        </div>

        <div className="mx-auto max-w-4xl px-4 text-center text-white relative z-10">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4 animate-text-shimmer">
              Ready to Experience the Future of Translation?
            </h2>
            <p className="text-lg text-white/90 mb-8 animate-fade-in-up animate-delay-200">
              Join thousands of users who trust GeoSpeak for their translation needs
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animate-delay-400">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="hover-lift hover:scale-110 transition-all duration-300"
              >
                <Link href="/translate">Start Translating</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white hover:text-white hover-scale border-white/20 hover:bg-white/10"
              >
                <Link href="/auth/signup">Create Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
