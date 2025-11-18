"use client"

import { useState, useEffect } from "react"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import {
  BarChart3,
  TrendingUp,
  Globe,
  Clock,
  Target,
  Calendar,
  Award,
  Zap,
  Users,
  Activity,
  ArrowRight,
} from "lucide-react"
import { useAuth } from "@/components/auth-context"

interface DashboardStats {
  totalTranslations: number
  languagesUsed: number
  accuracyScore: number
  timesSaved: number
  streak: number
  favoriteLanguage: string
  recentActivity: ActivityItem[]
  achievements: Achievement[]
  weeklyStats: WeeklyStats[]
}

interface ActivityItem {
  id: string
  type: "translation" | "search" | "achievement"
  description: string
  timestamp: string
  languages?: string[]
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  progress?: number
  maxProgress?: number
}

interface WeeklyStats {
  day: string
  translations: number
}

interface TranslationHistory {
  id: string
  sourceText: string
  translatedText: string
  sourceLang: string
  targetLang: string
  timestamp: string
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  const calculateUserStats = (): DashboardStats => {
    const history: TranslationHistory[] = JSON.parse(localStorage.getItem(`gs_history_${user?.id}`) || "[]")
    const userSettings = JSON.parse(localStorage.getItem("userSettings") || "{}")

    // Calculate total translations
    const totalTranslations = history.length

    // Calculate unique languages used
    const languagesSet = new Set<string>()
    history.forEach((item) => {
      languagesSet.add(item.sourceLang)
      languagesSet.add(item.targetLang)
    })
    const languagesUsed = languagesSet.size

    // Calculate favorite language (most translated to)
    const targetLangCount: { [key: string]: number } = {}
    history.forEach((item) => {
      targetLangCount[item.targetLang] = (targetLangCount[item.targetLang] || 0) + 1
    })
    const favoriteLanguage = Object.keys(targetLangCount).reduce(
      (a, b) => (targetLangCount[a] > targetLangCount[b] ? a : b),
      "English",
    )

    // Calculate streak (simplified - consecutive days with translations)
    const today = new Date()
    let streak = 0
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(today.getDate() - i)
      const dayTranslations = history.filter((item) => {
        const itemDate = new Date(item.timestamp)
        return itemDate.toDateString() === checkDate.toDateString()
      })
      if (dayTranslations.length > 0) {
        streak++
      } else if (i > 0) {
        break
      }
    }

    // Calculate weekly stats
    const weeklyStats: WeeklyStats[] = []
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dayName = days[date.getDay()]
      const dayTranslations = history.filter((item) => {
        const itemDate = new Date(item.timestamp)
        return itemDate.toDateString() === date.toDateString()
      }).length
      weeklyStats.push({ day: dayName, translations: dayTranslations })
    }

    // Generate recent activity from history
    const recentActivity: ActivityItem[] = history
      .slice(-4)
      .reverse()
      .map((item, index) => ({
        id: item.id,
        type: "translation" as const,
        description: `Translated "${item.sourceText.substring(0, 30)}${item.sourceText.length > 30 ? "..." : ""}" from ${item.sourceLang} to ${item.targetLang}`,
        timestamp: getRelativeTime(item.timestamp),
        languages: [item.sourceLang, item.targetLang],
      }))

    // Calculate achievements based on real data
    const achievements: Achievement[] = [
      {
        id: "1",
        title: "First Translation",
        description: "Complete your first translation",
        icon: "🎯",
        unlocked: totalTranslations > 0,
      },
      {
        id: "2",
        title: "Polyglot",
        description: "Use 5 different languages",
        icon: "🌍",
        unlocked: languagesUsed >= 5,
        progress: Math.min(languagesUsed, 5),
        maxProgress: 5,
      },
      {
        id: "3",
        title: "Speed Demon",
        description: "Complete 50 translations",
        icon: "⚡",
        unlocked: totalTranslations >= 50,
        progress: Math.min(totalTranslations, 50),
        maxProgress: 50,
      },
      {
        id: "4",
        title: "Consistency King",
        description: "Maintain a 7-day streak",
        icon: "👑",
        unlocked: streak >= 7,
        progress: Math.min(streak, 7),
        maxProgress: 7,
      },
    ]

    return {
      totalTranslations,
      languagesUsed,
      accuracyScore: Math.min(95 + Math.floor(totalTranslations / 10), 100), // Simulated accuracy that improves with usage
      timesSaved: Math.floor(totalTranslations * 2.5), // Estimated minutes saved
      streak,
      favoriteLanguage,
      recentActivity,
      achievements,
      weeklyStats,
    }
  }

  const getRelativeTime = (timestamp: string): string => {
    const now = new Date()
    const past = new Date(timestamp)
    const diffMs = now.getTime() - past.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`
    return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`
  }

  useEffect(() => {
    const loadUserStats = () => {
      const userStats = calculateUserStats()
      setStats(userStats)
      setLoading(false)
    }

    // Simulate loading delay for smooth UX
    setTimeout(loadUserStats, 800)
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50">
        <SiteHeader />
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="loading-shimmer h-4 w-20 rounded mb-2"></div>
                  <div className="loading-shimmer h-8 w-16 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    )
  }

  if (!stats) return null

  return (
    <main className="min-h-screen bg-slate-50">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-down">
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-violet-600 animate-float" />
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name || "User"}! Here's your translation activity overview.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="animate-fade-in-up animate-delay-100 hover-lift group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Translations</p>
                  <p className="text-2xl font-bold text-violet-600 group-hover:scale-110 transition-transform duration-300">
                    {stats.totalTranslations.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-violet-100 rounded-full group-hover:scale-110 transition-transform duration-300 animate-float">
                  <Zap className="h-6 w-6 text-violet-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in-up animate-delay-200 hover-lift group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Languages Used</p>
                  <p className="text-2xl font-bold text-blue-600 group-hover:scale-110 transition-transform duration-300">
                    {stats.languagesUsed}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full group-hover:scale-110 transition-transform duration-300 animate-float">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in-up animate-delay-300 hover-lift group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Accuracy Score</p>
                  <p className="text-2xl font-bold text-green-600 group-hover:scale-110 transition-transform duration-300">
                    {stats.accuracyScore}%
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-full group-hover:scale-110 transition-transform duration-300 animate-float">
                  <Target className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in-up animate-delay-400 hover-lift group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Current Streak</p>
                  <p className="text-2xl font-bold text-orange-600 group-hover:scale-110 transition-transform duration-300">
                    {stats.streak} days
                  </p>
                </div>
                <div className="p-3 bg-orange-100 rounded-full group-hover:scale-110 transition-transform duration-300 animate-float">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Weekly Activity Chart */}
          <Card className="lg:col-span-2 animate-fade-in-left hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-violet-600 animate-float" />
                Weekly Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.weeklyStats.map((day, index) => (
                  <div
                    key={day.day}
                    className={`flex items-center gap-4 animate-fade-in-up animate-delay-${(index + 1) * 100}`}
                  >
                    <div className="w-12 text-sm font-medium text-muted-foreground">{day.day}</div>
                    <div className="flex-1">
                      <Progress
                        value={
                          stats.weeklyStats.length > 0
                            ? (day.translations / Math.max(...stats.weeklyStats.map((s) => s.translations), 1)) * 100
                            : 0
                        }
                        className="h-3"
                      />
                    </div>
                    <div className="w-12 text-sm font-medium text-right">{day.translations}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="animate-fade-in-right hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-600 animate-float" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild className="w-full justify-start hover-scale bg-transparent" variant="outline">
                <Link href="/translate">
                  <Zap className="h-4 w-4 mr-2" />
                  New Translation
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Link>
              </Button>
              <Button asChild className="w-full justify-start hover-scale bg-transparent" variant="outline">
                <Link href="/history">
                  <Clock className="h-4 w-4 mr-2" />
                  View History
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Link>
              </Button>
              <Button asChild className="w-full justify-start hover-scale bg-transparent" variant="outline">
                <Link href="/settings">
                  <Users className="h-4 w-4 mr-2" />
                  Settings
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 mt-8">
          {/* Recent Activity */}
          <Card className="animate-fade-in-up animate-delay-600 hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-green-600 animate-float" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.recentActivity.length > 0 ? (
                  stats.recentActivity.map((activity, index) => (
                    <div
                      key={activity.id}
                      className={`flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-300 animate-fade-in-up animate-delay-${(index + 1) * 100}`}
                    >
                      <div className="p-2 rounded-full bg-blue-100 text-blue-600 animate-float">
                        <Globe className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                        <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                        {activity.languages && (
                          <div className="flex gap-1 mt-1">
                            {activity.languages.map((lang) => (
                              <Badge key={lang} variant="secondary" className="text-xs">
                                {lang.toUpperCase()}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Globe className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No translations yet. Start translating to see your activity!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="animate-fade-in-up animate-delay-700 hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-600 animate-float" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.achievements.map((achievement, index) => (
                  <div
                    key={achievement.id}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 animate-fade-in-up animate-delay-${(index + 1) * 100} ${
                      achievement.unlocked
                        ? "bg-yellow-50 border border-yellow-200 hover:bg-yellow-100"
                        : "bg-muted/50 hover:bg-muted"
                    }`}
                  >
                    <div className={`text-2xl animate-float ${achievement.unlocked ? "grayscale-0" : "grayscale"}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h4
                        className={`font-medium ${achievement.unlocked ? "text-yellow-800" : "text-muted-foreground"}`}
                      >
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      {!achievement.unlocked && achievement.progress !== undefined && achievement.maxProgress && (
                        <div className="mt-2">
                          <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">
                            {achievement.progress} / {achievement.maxProgress}
                          </p>
                        </div>
                      )}
                    </div>
                    {achievement.unlocked && (
                      <Badge className="bg-yellow-600 hover:bg-yellow-700 animate-scale-in">Unlocked</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
