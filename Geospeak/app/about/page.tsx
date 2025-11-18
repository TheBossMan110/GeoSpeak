"use client"

import { SiteHeader } from "@/components/site-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Target, Users, Globe, Heart, Shield, Rocket } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Accuracy First",
    description:
      "We prioritize translation accuracy above all else, using cutting-edge AI to deliver precise, context-aware results.",
  },
  {
    icon: Users,
    title: "User-Centric Design",
    description:
      "Every feature is designed with our users in mind, creating intuitive experiences that make translation effortless.",
  },
  {
    icon: Globe,
    title: "Global Accessibility",
    description:
      "Breaking down language barriers to connect people worldwide and make information universally accessible.",
  },
  {
    icon: Shield,
    title: "Privacy & Security",
    description:
      "Your data is protected with enterprise-grade security while maintaining the highest standards of privacy.",
  },
]

const team = [
  {
    name: "Muhammad Mudasir",
    role: "Founder & CEO",
    description: "Former Google Translate engineer with 10+ years in AI and natural language processing.",
  },
  {
    name: "Zaki Haider",
    role: "Head of AI",
    description: "PhD in Computational Linguistics, specializing in multilingual AI systems and neural translation.",
  },
  {
    name: "Hamza Akram",
    role: "Lead Developer",
    description: "Full-stack engineer passionate about creating seamless user experiences for global communication.",
  },
  {
    name: "Yuki Tanaka",
    role: "UX Designer",
    description: "Design expert focused on making complex AI technology accessible and intuitive for everyone.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-32 left-16 w-3 h-3 bg-blue-400 rounded-full animate-float opacity-50"></div>
        <div className="absolute top-60 right-24 w-2 h-2 bg-indigo-400 rounded-full animate-float-delayed opacity-60"></div>
        <div className="absolute bottom-32 left-32 w-4 h-4 bg-purple-400 rounded-full animate-float opacity-40"></div>
        <div className="absolute bottom-60 right-16 w-3 h-3 bg-teal-400 rounded-full animate-float-delayed opacity-50"></div>
      </div>

      <SiteHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 animate-gradient-shift">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.1),transparent)]" />
        <div className="absolute top-16 right-16 w-24 h-24 border-2 border-white/20 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-16 left-16 w-20 h-20 border border-white/10 rotate-45 animate-pulse"></div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 text-white">
          <div className="max-w-3xl animate-fade-in-up">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 animate-text-shimmer">
              Connecting the World
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 animate-gradient-shift">
                One Translation at a Time
              </span>
            </h1>
            <p className="text-lg text-white/90 leading-relaxed animate-fade-in-up animate-delay-200">
              GeoSpeak was born from a simple belief: language should never be a barrier to human connection, learning,
              or opportunity. We're building the future of translation technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white relative">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 animate-text-shimmer">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We're on a mission to eliminate language barriers and make global communication effortless. By combining
                advanced AI with intuitive design, we're creating translation tools that understand context, culture,
                and nuance.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Every day, millions of people struggle to communicate across languages. We believe technology can bridge
                these gaps, fostering understanding and collaboration in our increasingly connected world.
              </p>
            </div>
            <div className="animate-fade-in-right">
              <Card className="hover-lift hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-2 hover:scale-105 transition-all duration-500 group">
                <CardContent className="p-8 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white mb-6 animate-float group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 relative z-10">
                    <Heart className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300 relative z-10">
                    Built with Purpose
                  </h3>
                  <p className="text-gray-600 relative z-10">
                    Every feature we build is designed to bring people closer together, making the world a more
                    connected and understanding place.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-text-shimmer">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do and every decision we make
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className={`hover-lift animate-fade-in-up animate-delay-${(index + 1) * 200} group hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-2 hover:scale-105 transition-all duration-500`}
              >
                <CardContent className="p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-violet-100 text-violet-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 animate-float relative z-10">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-violet-600 transition-colors duration-300">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white relative">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-text-shimmer">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Passionate experts from around the world, united by our mission to connect humanity through language
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <Card
                key={member.name}
                className={`hover-lift animate-fade-in-up animate-delay-${(index + 1) * 100} group text-center hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-2 hover:scale-105 transition-all duration-500`}
              >
                <CardContent className="p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 animate-float relative z-10">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-violet-600 transition-colors duration-300 relative z-10">
                    {member.name}
                  </h3>
                  <p className="text-sm text-violet-600 font-medium mb-3 relative z-10">{member.role}</p>
                  <p className="text-sm text-gray-600 leading-relaxed relative z-10">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 relative overflow-hidden animate-gradient-shift">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-12 left-24 w-28 h-28 bg-white/5 rounded-full animate-float"></div>
          <div className="absolute bottom-12 right-24 w-20 h-20 bg-white/10 rounded-full animate-float-delayed"></div>
        </div>

        <div className="mx-auto max-w-4xl px-4 text-center text-white relative z-10">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 text-white mb-6 animate-float group-hover:scale-110 transition-all duration-300">
              <Rocket className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold mb-4 animate-text-shimmer">Join Our Journey</h2>
            <p className="text-lg text-white/90 mb-8 animate-fade-in-up animate-delay-200">
              Be part of the translation revolution. Start connecting with the world today.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animate-delay-400">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="hover-lift hover:scale-110 transition-all duration-300"
              >
                <Link href="/translate">Try GeoSpeak</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white hover:text-white hover-scale border-white/20 hover:bg-white/10"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
