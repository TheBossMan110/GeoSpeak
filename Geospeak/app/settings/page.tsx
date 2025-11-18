"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Settings, User, Globe, Volume2, Palette, Shield, Database, Mic, Save, RotateCcw } from "lucide-react"
import { useAuth } from "@/components/auth-context"

interface UserSettings {
  // Profile
  name: string
  email: string

  // Translation Preferences
  defaultSourceLang: string
  defaultTargetLang: string
  autoDetectLanguage: boolean
  saveHistory: boolean

  // Audio Settings
  enableTTS: boolean
  ttsVoice: string
  enableMicrophone: boolean

  // UI Preferences
  theme: string
  fontSize: string
  compactMode: boolean

  // Notifications
  emailNotifications: boolean
  pushNotifications: boolean
  translationReminders: boolean

  // Privacy
  dataCollection: boolean
  shareUsageStats: boolean

  // Advanced
  vectorSearch: boolean
  contextualTranslation: boolean
  offlineMode: boolean
}

const languages = [
  { code: "auto", name: "Auto-detect" },
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
]

const voices = [
  { value: "default", label: "Default Voice" },
  { value: "male", label: "Male Voice" },
  { value: "female", label: "Female Voice" },
  { value: "neural", label: "Neural Voice (Premium)" },
]

export default function SettingsPage() {
  const { user } = useAuth()

  const [settings, setSettings] = useState<UserSettings>({
    name: user?.name || "",
    email: user?.email || "",
    defaultSourceLang: "auto",
    defaultTargetLang: "en",
    autoDetectLanguage: true,
    saveHistory: true,
    enableTTS: true,
    ttsVoice: "default",
    enableMicrophone: true,
    theme: "system",
    fontSize: "medium",
    compactMode: false,
    emailNotifications: true,
    pushNotifications: false,
    translationReminders: false,
    dataCollection: true,
    shareUsageStats: false,
    vectorSearch: true,
    contextualTranslation: true,
    offlineMode: false,
  })

  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSettingChange = (key: keyof UserSettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  const handleSave = async () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 1000)
  }

  const handleReset = () => {
    setSettings({
      name: user?.name || "",
      email: user?.email || "",
      defaultSourceLang: "auto",
      defaultTargetLang: "en",
      autoDetectLanguage: true,
      saveHistory: true,
      enableTTS: true,
      ttsVoice: "default",
      enableMicrophone: true,
      theme: "system",
      fontSize: "medium",
      compactMode: false,
      emailNotifications: true,
      pushNotifications: false,
      translationReminders: false,
      dataCollection: true,
      shareUsageStats: false,
      vectorSearch: true,
      contextualTranslation: true,
      offlineMode: false,
    })
    setSaved(false)
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <SiteHeader />

      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 animate-fade-in-down">
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <Settings className="h-6 w-6 text-violet-600 animate-float" />
            Settings
          </h1>
          <p className="text-muted-foreground">Customize your GeoSpeak experience</p>
        </div>

        {saved && (
          <Alert className="mb-6 animate-fade-in-left">
            <Save className="h-4 w-4" />
            <AlertDescription>Settings saved successfully!</AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          {/* Profile Settings */}
          <Card className="animate-fade-in-up hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-violet-600 animate-float" />
                Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={settings.name}
                    onChange={(e) => handleSettingChange("name", e.target.value)}
                    className="transition-all duration-300 focus:scale-105"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleSettingChange("email", e.target.value)}
                    className="transition-all duration-300 focus:scale-105"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Translation Preferences */}
          <Card className="animate-fade-in-up animate-delay-100 hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-600 animate-float" />
                Translation Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Default Source Language</Label>
                  <Select
                    value={settings.defaultSourceLang}
                    onValueChange={(value) => handleSettingChange("defaultSourceLang", value)}
                  >
                    <SelectTrigger className="transition-all duration-300 focus:scale-105">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          {lang.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Default Target Language</Label>
                  <Select
                    value={settings.defaultTargetLang}
                    onValueChange={(value) => handleSettingChange("defaultTargetLang", value)}
                  >
                    <SelectTrigger className="transition-all duration-300 focus:scale-105">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages
                        .filter((l) => l.code !== "auto")
                        .map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            {lang.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-detect Language</Label>
                    <p className="text-sm text-muted-foreground">Automatically detect the source language</p>
                  </div>
                  <Switch
                    checked={settings.autoDetectLanguage}
                    onCheckedChange={(checked) => handleSettingChange("autoDetectLanguage", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Save Translation History</Label>
                    <p className="text-sm text-muted-foreground">Keep a record of your translations</p>
                  </div>
                  <Switch
                    checked={settings.saveHistory}
                    onCheckedChange={(checked) => handleSettingChange("saveHistory", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audio Settings */}
          <Card className="animate-fade-in-up animate-delay-200 hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-green-600 animate-float" />
                Audio Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Text-to-Speech</Label>
                  <p className="text-sm text-muted-foreground">Enable audio playback of translations</p>
                </div>
                <Switch
                  checked={settings.enableTTS}
                  onCheckedChange={(checked) => handleSettingChange("enableTTS", checked)}
                />
              </div>

              {settings.enableTTS && (
                <div className="space-y-4 pl-4 border-l-2 border-green-200 animate-fade-in-right">
                  <div className="space-y-2">
                    <Label>Voice Type</Label>
                    <Select value={settings.ttsVoice} onValueChange={(value) => handleSettingChange("ttsVoice", value)}>
                      <SelectTrigger className="transition-all duration-300 focus:scale-105">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {voices.map((voice) => (
                          <SelectItem key={voice.value} value={voice.value}>
                            {voice.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mic className="h-4 w-4 text-orange-600" />
                  <div>
                    <Label>Microphone Input</Label>
                    <p className="text-sm text-muted-foreground">Enable voice input for translations</p>
                  </div>
                </div>
                <Switch
                  checked={settings.enableMicrophone}
                  onCheckedChange={(checked) => handleSettingChange("enableMicrophone", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* UI Preferences */}
          <Card className="animate-fade-in-up animate-delay-300 hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-purple-600 animate-float" />
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Theme</Label>
                  <Select value={settings.theme} onValueChange={(value) => handleSettingChange("theme", value)}>
                    <SelectTrigger className="transition-all duration-300 focus:scale-105">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Font Size</Label>
                  <Select value={settings.fontSize} onValueChange={(value) => handleSettingChange("fontSize", value)}>
                    <SelectTrigger className="transition-all duration-300 focus:scale-105">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Compact Mode</Label>
                  <p className="text-sm text-muted-foreground">Use a more compact interface layout</p>
                </div>
                <Switch
                  checked={settings.compactMode}
                  onCheckedChange={(checked) => handleSettingChange("compactMode", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Advanced Settings */}
          <Card className="animate-fade-in-up animate-delay-400 hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-indigo-600 animate-float" />
                Advanced Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Vector Search</Label>
                  <p className="text-sm text-muted-foreground">Use AI embeddings for semantic translation search</p>
                </div>
                <Switch
                  checked={settings.vectorSearch}
                  onCheckedChange={(checked) => handleSettingChange("vectorSearch", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Contextual Translation</Label>
                  <p className="text-sm text-muted-foreground">Use context from previous translations</p>
                </div>
                <Switch
                  checked={settings.contextualTranslation}
                  onCheckedChange={(checked) => handleSettingChange("contextualTranslation", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Offline Mode</Label>
                  <p className="text-sm text-muted-foreground">Enable basic translations without internet</p>
                </div>
                <Switch
                  checked={settings.offlineMode}
                  onCheckedChange={(checked) => handleSettingChange("offlineMode", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card className="animate-fade-in-up animate-delay-500 hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-red-600 animate-float" />
                Privacy & Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Data Collection</Label>
                  <p className="text-sm text-muted-foreground">Allow collection of usage data to improve the service</p>
                </div>
                <Switch
                  checked={settings.dataCollection}
                  onCheckedChange={(checked) => handleSettingChange("dataCollection", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Share Usage Statistics</Label>
                  <p className="text-sm text-muted-foreground">Share anonymous usage statistics</p>
                </div>
                <Switch
                  checked={settings.shareUsageStats}
                  onCheckedChange={(checked) => handleSettingChange("shareUsageStats", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 animate-fade-in-up animate-delay-600">
            <Button onClick={handleSave} disabled={loading} className="hover-lift transition-all duration-300">
              <Save className="h-4 w-4 mr-2" />
              {loading ? "Saving..." : "Save Settings"}
            </Button>
            <Button
              variant="outline"
              onClick={handleReset}
              className="hover-scale transition-all duration-300 bg-transparent"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
