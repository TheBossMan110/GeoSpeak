"use client"

import type React from "react"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Mail, MessageSquare, Phone, MapPin, Clock, Send, CheckCircle, HelpCircle, Bug, Lightbulb } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help via email within 24 hours",
    contact: "mudasirhanif5438@gmail.com",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our support team in real-time",
    contact: "Available 9 AM - 6 PM PST",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak directly with our experts",
    contact: "+92 3042278844",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
]

const offices = [
  {
    city: "San Francisco",
    address: "123 Translation St, Suite 400",
    zipcode: "San Francisco, CA 94105",
    timezone: "PST (UTC-8)",
  },
  // {
  //   city: "London",
  //   address: "456 Language Ave, Floor 3",
  //   zipcode: "London, UK EC1A 1BB",
  //   timezone: "GMT (UTC+0)",
  // },
  // {
  //   city: "Tokyo",
  //   address: "789 Global Plaza, 15F",
  //   zipcode: "Tokyo, Japan 100-0001",
  //   timezone: "JST (UTC+9)",
  // },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    // Simulate form submission
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setFormData({
        name: "",
        email: "",
        subject: "",
        category: "",
        message: "",
      })
    }, 2000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-24 left-12 w-3 h-3 bg-emerald-400 rounded-full animate-float opacity-60"></div>
        <div className="absolute top-48 right-16 w-2 h-2 bg-teal-400 rounded-full animate-float-delayed opacity-50"></div>
        <div className="absolute bottom-48 left-24 w-4 h-4 bg-cyan-400 rounded-full animate-float opacity-40"></div>
        <div className="absolute bottom-24 right-12 w-3 h-3 bg-green-400 rounded-full animate-float-delayed opacity-50"></div>
      </div>

      <SiteHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 animate-gradient-shift">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent)]" />
        <div className="absolute top-20 left-20 w-28 h-28 border-2 border-white/20 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-white/10 rotate-45 animate-pulse"></div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 text-white">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 animate-text-shimmer">
              Get in Touch
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 animate-gradient-shift">
                We're Here to Help
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/90 animate-fade-in-up animate-delay-200">
              Have questions, feedback, or need support? Our team is ready to assist you with anything you need.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white relative">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-text-shimmer">How Can We Help?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the best way to reach us based on your needs and urgency
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {contactMethods.map((method, index) => (
              <Card
                key={method.title}
                className={`hover-lift animate-fade-in-up animate-delay-${(index + 1) * 200} group cursor-pointer hover:shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-2 hover:scale-105 transition-all duration-500`}
              >
                <CardContent className="p-6 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${method.bgColor} ${method.color} mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 animate-float relative z-10`}
                  >
                    <method.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300 relative z-10">
                    {method.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 relative z-10">{method.description}</p>
                  <p className="text-emerald-600 font-medium relative z-10">{method.contact}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 relative">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="animate-fade-in-left">
              <Card className="hover-lift hover:shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-1 hover:scale-[1.02] transition-all duration-500 group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="h-5 w-5 text-emerald-600 animate-float group-hover:scale-110 transition-transform duration-300" />
                    Send us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {success ? (
                    <div className="text-center py-8 animate-scale-in relative z-10">
                      <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4 animate-float" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Message Sent!</h3>
                      <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                      <Button onClick={() => setSuccess(false)} variant="outline" className="mt-4 hover-scale">
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Name *</label>
                          <Input
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            placeholder="Your full name"
                            className="transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-emerald-500/20"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Email *</label>
                          <Input
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="your@email.com"
                            className="transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-emerald-500/20"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) => handleInputChange("category", value)}
                        >
                          <SelectTrigger className="transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-emerald-500/20">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="support">
                              <div className="flex items-center gap-2">
                                <HelpCircle className="h-4 w-4" />
                                Technical Support
                              </div>
                            </SelectItem>
                            <SelectItem value="bug">
                              <div className="flex items-center gap-2">
                                <Bug className="h-4 w-4" />
                                Bug Report
                              </div>
                            </SelectItem>
                            <SelectItem value="feature">
                              <div className="flex items-center gap-2">
                                <Lightbulb className="h-4 w-4" />
                                Feature Request
                              </div>
                            </SelectItem>
                            <SelectItem value="general">
                              <div className="flex items-center gap-2">
                                <MessageSquare className="h-4 w-4" />
                                General Inquiry
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Subject *</label>
                        <Input
                          value={formData.subject}
                          onChange={(e) => handleInputChange("subject", e.target.value)}
                          placeholder="Brief description of your inquiry"
                          className="transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-emerald-500/20"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Message *</label>
                        <Textarea
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          placeholder="Please provide details about your inquiry..."
                          className="min-h-32 transition-all duration-300 focus:scale-105 focus:shadow-lg focus:shadow-emerald-500/20"
                          required
                        />
                      </div>

                      {error && (
                        <Alert variant="destructive" className="animate-fade-in-left">
                          <AlertDescription>{error}</AlertDescription>
                        </Alert>
                      )}

                      <Button
                        type="submit"
                        className="w-full hover-lift transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30"
                        disabled={loading}
                      >
                        {loading ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Office Locations */}
            <div className="animate-fade-in-right">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2 animate-text-shimmer">
                  <MapPin className="h-6 w-6 text-emerald-600 animate-float" />
                  Our Offices
                </h3>
                <p className="text-gray-600">
                  We have teams around the world to provide you with the best support in your timezone.
                </p>
              </div>

              <div className="space-y-6">
                {offices.map((office, index) => (
                  <Card
                    key={office.city}
                    className={`hover-lift animate-fade-in-up animate-delay-${(index + 1) * 200} hover:shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-1 hover:scale-105 transition-all duration-500 group`}
                  >
                    <CardContent className="p-6 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300 relative z-10">
                        {office.city}
                      </h4>
                      <div className="space-y-1 text-sm text-gray-600 relative z-10">
                        <p>{office.address}</p>
                        <p>{office.zipcode}</p>
                        <div className="flex items-center gap-1 pt-2">
                          <Clock className="h-4 w-4 text-emerald-600 animate-float" />
                          <span className="text-emerald-600 font-medium">{office.timezone}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-8 hover-lift animate-fade-in-up animate-delay-800 hover:shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-1 hover:scale-105 transition-all duration-500 group">
                <CardContent className="p-6 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <Clock className="h-12 w-12 text-emerald-600 mx-auto mb-4 animate-float group-hover:scale-110 transition-transform duration-300 relative z-10" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors duration-300 relative z-10">
                    Support Hours
                  </h4>
                  <p className="text-gray-600 text-sm relative z-10">
                    Monday - Friday: 9:00 AM - 6:00 PM (Local Time)
                    <br />
                    Weekend: Emergency support only
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
