import { SiteHeader } from "@/components/site-header"
import { TranslationForm } from "@/components/translation-form"

export default function TranslatePage() {
  return (
    <main className="min-h-screen bg-animated-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-floating-particles"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-purple-600/10"></div>

      <SiteHeader />
      <div className="relative mx-auto max-w-6xl px-4 py-8">
        <div className="animate-fade-in-down text-center mb-8">
          <h1 className="text-4xl font-bold animate-text-shimmer bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Instant AI Translation
          </h1>
          <p className="text-xl text-gray-600 animate-fade-in-up animate-delay-200 max-w-2xl mx-auto">
            Break language barriers with our advanced AI-powered translation engine. Translate text between over 100
            languages with context-aware accuracy.
          </p>
        </div>

        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-float animate-delay-300"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-20 animate-float animate-delay-500"></div>

        <div className="mt-8 animate-bounce-in animate-delay-400">
          <TranslationForm />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up animate-delay-600">
          <div className="text-center p-6 rounded-xl bg-white/80 backdrop-blur-sm hover-card-glow animate-fade-in-left animate-delay-700">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse-glow">
              <span className="text-white font-bold text-xl">AI</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">AI-Powered</h3>
            <p className="text-gray-600 text-sm">Advanced neural networks for accurate translations</p>
          </div>

          <div className="text-center p-6 rounded-xl bg-white/80 backdrop-blur-sm hover-card-glow animate-fade-in-up animate-delay-800">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse-glow animate-delay-200">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
            <p className="text-gray-600 text-sm">Get translations in milliseconds, not minutes</p>
          </div>

          <div className="text-center p-6 rounded-xl bg-white/80 backdrop-blur-sm hover-card-glow animate-fade-in-right animate-delay-900">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse-glow animate-delay-400">
              <span className="text-white font-bold text-xl">🌍</span>
            </div>
            <h3 className="font-semibold text-lg mb-2">100+ Languages</h3>
            <p className="text-gray-600 text-sm">Support for major world languages and dialects</p>
          </div>
        </div>
      </div>
    </main>
  )
}
