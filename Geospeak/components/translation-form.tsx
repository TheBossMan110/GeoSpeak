"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Mic, Volume2, Copy, ArrowRightLeft } from "lucide-react"
import { useAuth } from "@/components/auth-context"

const languages = [
  { code: "auto", name: "Auto" },
  { code: "af", name: "Afrikaans" },
  { code: "sq", name: "Albanian" },
  { code: "am", name: "Amharic" },
  { code: "ar", name: "Arabic" },
  { code: "hy", name: "Armenian" },
  { code: "as", name: "Assamese" },
  { code: "ay", name: "Aymara" },
  { code: "az", name: "Azerbaijani" },
  { code: "bm", name: "Bambara" },
  { code: "eu", name: "Basque" },
  { code: "be", name: "Belarusian" },
  { code: "bn", name: "Bengali" },
  { code: "bho", name: "Bhojpuri" },
  { code: "bs", name: "Bosnian" },
  { code: "bg", name: "Bulgarian" },
  { code: "my", name: "Burmese" },
  { code: "ca", name: "Catalan" },
  { code: "ceb", name: "Cebuano" },
  { code: "zh-cn", name: "Chinese (Simplified)" },
  { code: "zh-tw", name: "Chinese (Traditional)" },
  { code: "co", name: "Corsican" },
  { code: "hr", name: "Croatian" },
  { code: "cs", name: "Czech" },
  { code: "da", name: "Danish" },
  { code: "dv", name: "Dhivehi" },
  { code: "doi", name: "Dogri" },
  { code: "nl", name: "Dutch" },
  { code: "en", name: "English" },
  { code: "eo", name: "Esperanto" },
  { code: "et", name: "Estonian" },
  { code: "ee", name: "Ewe" },
  { code: "tl", name: "Filipino" },
  { code: "fi", name: "Finnish" },
  { code: "fr", name: "French" },
  { code: "fy", name: "Frisian" },
  { code: "gl", name: "Galician" },
  { code: "ka", name: "Georgian" },
  { code: "de", name: "German" },
  { code: "el", name: "Greek" },
  { code: "gn", name: "Guarani" },
  { code: "gu", name: "Gujarati" },
  { code: "ht", name: "Haitian Creole" },
  { code: "ha", name: "Hausa" },
  { code: "haw", name: "Hawaiian" },
  { code: "iw", name: "Hebrew" },
  { code: "hi", name: "Hindi" },
  { code: "hmn", name: "Hmong" },
  { code: "hu", name: "Hungarian" },
  { code: "is", name: "Icelandic" },
  { code: "ig", name: "Igbo" },
  { code: "ilo", name: "Ilocano" },
  { code: "id", name: "Indonesian" },
  { code: "ga", name: "Irish" },
  { code: "it", name: "Italian" },
  { code: "ja", name: "Japanese" },
  { code: "jw", name: "Javanese" },
  { code: "kn", name: "Kannada" },
  { code: "kk", name: "Kazakh" },
  { code: "km", name: "Khmer" },
  { code: "rw", name: "Kinyarwanda" },
  { code: "gom", name: "Konkani" },
  { code: "ko", name: "Korean" },
  { code: "kri", name: "Krio" },
  { code: "ku", name: "Kurdish" },
  { code: "ky", name: "Kyrgyz" },
  { code: "lo", name: "Lao" },
  { code: "la", name: "Latin" },
  { code: "lv", name: "Latvian" },
  { code: "ln", name: "Lingala" },
  { code: "lt", name: "Lithuanian" },
  { code: "lb", name: "Luxembourgish" },
  { code: "mk", name: "Macedonian" },
  { code: "mai", name: "Maithili" },
  { code: "mg", name: "Malagasy" },
  { code: "ms", name: "Malay" },
  { code: "ml", name: "Malayalam" },
  { code: "mt", name: "Maltese" },
  { code: "mni-mtei", name: "Manipuri (Meitei)" },
  { code: "mi", name: "Maori" },
  { code: "mr", name: "Marathi" },
  { code: "lus", name: "Mizo" },
  { code: "mn", name: "Mongolian" },
  { code: "ne", name: "Nepali" },
  { code: "no", name: "Norwegian" },
  { code: "ny", name: "Nyanja (Chichewa)" },
  { code: "or", name: "Odia (Oriya)" },
  { code: "om", name: "Oromo" },
  { code: "ps", name: "Pashto" },
  { code: "fa", name: "Persian" },
  { code: "pl", name: "Polish" },
  { code: "pt", name: "Portuguese" },
  { code: "pa", name: "Punjabi" },
  { code: "qu", name: "Quechua" },
  { code: "ro", name: "Romanian" },
  { code: "ru", name: "Russian" },
  { code: "sm", name: "Samoan" },
  { code: "sa", name: "Sanskrit" },
  { code: "gd", name: "Scots Gaelic" },
  { code: "sr", name: "Serbian" },
  { code: "st", name: "Sesotho" },
  { code: "sn", name: "Shona" },
  { code: "sd", name: "Sindhi" },
  { code: "si", name: "Sinhala" },
  { code: "sk", name: "Slovak" },
  { code: "sl", name: "Slovenian" },
  { code: "so", name: "Somali" },
  { code: "es", name: "Spanish" },
  { code: "su", name: "Sundanese" },
  { code: "sw", name: "Swahili" },
  { code: "sv", name: "Swedish" },
  { code: "ta", name: "Tamil" },
  { code: "tt", name: "Tatar" },
  { code: "te", name: "Telugu" },
  { code: "th", name: "Thai" },
  { code: "ti", name: "Tigrinya" },
  { code: "ts", name: "Tsonga" },
  { code: "tr", name: "Turkish" },
  { code: "tk", name: "Turkmen" },
  { code: "ak", name: "Twi (Akan)" },
  { code: "uk", name: "Ukrainian" },
  { code: "ur", name: "Urdu" },
  { code: "ug", name: "Uyghur" },
  { code: "uz", name: "Uzbek" },
  { code: "vi", name: "Vietnamese" },
  { code: "cy", name: "Welsh" },
  { code: "xh", name: "Xhosa" },
  { code: "yi", name: "Yiddish" },
  { code: "yo", name: "Yoruba" },
  { code: "zu", name: "Zulu" },
]

const getLanguageLocale = (langCode: string): string => {
  const localeMap: { [key: string]: string } = {
    af: "af-ZA", // Afrikaans
    sq: "sq-AL", // Albanian
    am: "am-ET", // Amharic
    ar: "ar-SA", // Arabic
    hy: "hy-AM", // Armenian
    az: "az-AZ", // Azerbaijani
    eu: "eu-ES", // Basque
    be: "be-BY", // Belarusian
    bn: "bn-BD", // Bengali
    bs: "bs-BA", // Bosnian
    bg: "bg-BG", // Bulgarian
    my: "my-MM", // Burmese
    ca: "ca-ES", // Catalan
    zh: "zh-CN", // Chinese (Simplified)
    "zh-TW": "zh-TW", // Chinese (Traditional)
    hr: "hr-HR", // Croatian
    cs: "cs-CZ", // Czech
    da: "da-DK", // Danish
    nl: "nl-NL", // Dutch
    en: "en-US", // English (US)
    "en-GB": "en-GB", // English (UK)
    et: "et-EE", // Estonian
    fi: "fi-FI", // Finnish
    fr: "fr-FR", // French
    gl: "gl-ES", // Galician
    ka: "ka-GE", // Georgian
    de: "de-DE", // German
    el: "el-GR", // Greek
    gu: "gu-IN", // Gujarati
    he: "he-IL", // Hebrew
    hi: "hi-IN", // Hindi
    hu: "hu-HU", // Hungarian
    is: "is-IS", // Icelandic
    id: "id-ID", // Indonesian
    it: "it-IT", // Italian
    ja: "ja-JP", // Japanese
    jv: "jv-ID", // Javanese
    kn: "kn-IN", // Kannada
    kk: "kk-KZ", // Kazakh
    km: "km-KH", // Khmer
    ko: "ko-KR", // Korean
    lo: "lo-LA", // Lao
    lv: "lv-LV", // Latvian
    lt: "lt-LT", // Lithuanian
    mk: "mk-MK", // Macedonian
    ms: "ms-MY", // Malay
    ml: "ml-IN", // Malayalam
    mr: "mr-IN", // Marathi
    mn: "mn-MN", // Mongolian
    ne: "ne-NP", // Nepali
    no: "no-NO", // Norwegian
    or: "or-IN", // Odia (Oriya)
    ps: "ps-AF", // Pashto
    fa: "fa-IR", // Persian
    pl: "pl-PL", // Polish
    pt: "pt-PT", // Portuguese (Portugal)
    "pt-BR": "pt-BR", // Portuguese (Brazil)
    pa: "pa-IN", // Punjabi
    ro: "ro-RO", // Romanian
    ru: "ru-RU", // Russian
    sr: "sr-RS", // Serbian
    si: "si-LK", // Sinhala
    sk: "sk-SK", // Slovak
    sl: "sl-SI", // Slovenian
    so: "so-SO", // Somali
    es: "es-ES", // Spanish (Spain)
    "es-MX": "es-MX", // Spanish (Mexico)
    su: "su-ID", // Sundanese
    sw: "sw-KE", // Swahili
    sv: "sv-SE", // Swedish
    tl: "tl-PH", // Tagalog
    tg: "tg-TJ", // Tajik
    ta: "ta-IN", // Tamil
    te: "te-IN", // Telugu
    th: "th-TH", // Thai
    tr: "tr-TR", // Turkish
    uk: "uk-UA", // Ukrainian
    ur: "ur-PK", // Urdu
    uz: "uz-UZ", // Uzbek
    vi: "vi-VN", // Vietnamese
    cy: "cy-GB", // Welsh
    xh: "xh-ZA", // Xhosa
    yi: "yi", // Yiddish
    yo: "yo-NG", // Yoruba
    zu: "zu-ZA", // Zulu
  }
  return localeMap[langCode] || langCode
}

export function TranslationForm() {
  const [sourceText, setSourceText] = useState("")
  const [translatedText, setTranslatedText] = useState("")
  const [sourceLang, setSourceLang] = useState("en")
  const [targetLang, setTargetLang] = useState("es")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [copiedSource, setCopiedSource] = useState(false)
  const [copiedTranslation, setCopiedTranslation] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const { user } = useAuth()

  const handleTranslate = async () => {
    if (!sourceText.trim()) return

    setLoading(true)
    setError("")

    try {
      const response = await fetch("http://localhost:5000/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          text: sourceText,
          sourceLang,
          targetLang,
          topK: 4, // Use vector search for context
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setTranslatedText(data.translation)

        if (user) {
          const sourceLangName = languages.find((lang) => lang.code === sourceLang)?.name || sourceLang
          const targetLangName = languages.find((lang) => lang.code === targetLang)?.name || targetLang

          const historyItem = {
            id: Date.now().toString(),
            sourceText,
            translatedText: data.translation,
            sourceLang: sourceLangName,
            targetLang: targetLangName,
            timestamp: new Date().toISOString(),
          }

          const existingHistory = JSON.parse(localStorage.getItem(`gs_history_${user.id}`) || "[]")
          existingHistory.push(historyItem)

          // Keep only last 100 translations
          if (existingHistory.length > 100) {
            existingHistory.shift()
          }

          localStorage.setItem(`gs_history_${user.id}`, JSON.stringify(existingHistory))
        }
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Translation failed")
      }
    } catch (err) {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleSwapLanguages = () => {
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setSourceText(translatedText)
    setTranslatedText("")
  }

  const handleSpeechRecognition = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      setError("Speech recognition not supported in this browser")
      return
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = getLanguageLocale(sourceLang)

    recognition.onstart = () => setIsListening(true)
    recognition.onend = () => setIsListening(false)
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setSourceText(transcript)
    }
    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error)
      setError(`Speech recognition failed: ${event.error}`)
      setIsListening(false)
    }

    recognition.start()
  }

  const handleTextToSpeech = (text: string, lang: string) => {
    if ("speechSynthesis" in window) {
      setSpeaking(true)

      const voices = speechSynthesis.getVoices()
      const locale = getLanguageLocale(lang)

      let selectedVoice = voices.find((voice) => voice.lang === locale || voice.lang.startsWith(lang))

      if (!selectedVoice) {
        selectedVoice = voices.find((voice) => voice.lang.toLowerCase().includes(lang.toLowerCase()))
      }

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = locale

      if (selectedVoice) {
        utterance.voice = selectedVoice
      }

      if (lang === "ar") {
        utterance.rate = 0.8 // Slower rate for Arabic
        utterance.pitch = 1.0
      } else if (lang === "tr") {
        utterance.rate = 0.9 // Slightly slower for Turkish
        utterance.pitch = 1.0
      } else {
        utterance.rate = 1.0
        utterance.pitch = 1.0
      }

      utterance.onend = () => setSpeaking(false)
      utterance.onerror = (event) => {
        console.error("Speech synthesis error:", event.error)
        setSpeaking(false)
        setError(`Speech failed: ${event.error}`)
      }

      if (voices.length === 0) {
        speechSynthesis.onvoiceschanged = () => {
          speechSynthesis.speak(utterance)
        }
      } else {
        speechSynthesis.speak(utterance)
      }
    } else {
      setError("Text-to-speech not supported in this browser")
    }
  }

  const copyToClipboard = async (text: string, type: "source" | "translation") => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === "source") {
        setCopiedSource(true)
        setTimeout(() => setCopiedSource(false), 2000)
      } else {
        setCopiedTranslation(true)
        setTimeout(() => setCopiedTranslation(false), 2000)
      }
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="animate-fade-in-left">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-base">
              <span>From</span>
              <Select value={sourceLang} onValueChange={setSourceLang}>
                <SelectTrigger className="w-32">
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
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Enter text to translate..."
              className="min-h-32 resize-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            />
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSpeechRecognition}
                disabled={isListening}
                className="hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 bg-transparent"
              >
                <Mic className={`h-4 w-4 ${isListening ? "text-red-500 animate-pulse" : ""}`} />
                {isListening ? "Listening..." : "Speak"}
              </Button>
              {sourceText && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(sourceText, "source")}
                    className={`hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 ${
                      copiedSource ? "bg-green-50 border-green-300 text-green-700" : ""
                    }`}
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    {copiedSource ? "Copied!" : "Copy"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTextToSpeech(sourceText, sourceLang)}
                    className="hover:bg-green-50 hover:border-green-300 transition-all duration-200"
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in-right">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between text-base">
              <span>To</span>
              <Select value={targetLang} onValueChange={setTargetLang}>
                <SelectTrigger className="w-32">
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
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={translatedText}
              readOnly
              placeholder="Translation will appear here..."
              className="min-h-32 resize-none bg-muted"
            />
            <div className="flex items-center gap-2">
              {translatedText && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(translatedText, "translation")}
                    className={`hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 ${
                      copiedTranslation ? "bg-green-50 border-green-300 text-green-700" : ""
                    }`}
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    {copiedTranslation ? "Copied!" : "Copy"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTextToSpeech(translatedText, targetLang)}
                    disabled={speaking}
                    className="hover:bg-green-50 hover:border-green-300 transition-all duration-200"
                  >
                    <Volume2 className={`h-4 w-4 mr-1 ${speaking ? "animate-pulse text-green-600" : ""}`} />
                    {speaking ? "Speaking..." : "Speak"}
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-center gap-4 animate-fade-in-up animate-delay-300">
        <Button
          variant="outline"
          size="sm"
          onClick={handleSwapLanguages}
          className="hover:bg-purple-50 hover:border-purple-300 transition-all duration-200 bg-transparent"
        >
          <ArrowRightLeft className="h-4 w-4" />
        </Button>
        <Button
          onClick={handleTranslate}
          disabled={loading || !sourceText.trim()}
          className="px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
        >
          {loading ? "Translating..." : "Translate"}
        </Button>
      </div>
    </div>
  )
}
