import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "GeoSpeak — Language Master",
  description: "Context-aware translations with Gemini AI, Turso storage, mic dictation, and history.",
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <SiteHeader />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 via-fuchsia-600 to-emerald-600 opacity-90 animate-gradient-shift" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.18),transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 text-white">
          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl animate-fade-in-up">
            Break Language Barriers with AI
          </h1>
          <p className="mt-4 max-w-2xl text-white/90 animate-fade-in-up animate-delay-200">
            Translate text instantly with advanced AI. Connect with the world in over 100 languages with precision and
            context.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-in-up animate-delay-400">
            <Button asChild variant="secondary" className="font-semibold hover-lift">
              <Link href="/translate">Start Translating</Link>
            </Button>
            <Button asChild variant="ghost" className="text-white hover:text-white hover-scale">
              <a href="#how-it-works">Learn More</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold animate-fade-in-up">How it works</h2>
        <p className="mx-auto mt-2 max-w-3xl text-center text-muted-foreground animate-fade-in-up animate-delay-100">
          This app uses a Backend-for-Frontend layer with Next.js Route Handlers to securely call Gemini for translation
          and embeddings, and Turso for storage. It also supports microphone dictation and text-to-speech. [Learn more
          in docs]
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border bg-white p-6 shadow-sm hover-lift animate-fade-in-up animate-delay-200">
            <h3 className="font-semibold">AI Translation</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Gemini provides high-quality, context-aware translations.
            </p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm hover-lift animate-fade-in-up animate-delay-300">
            <h3 className="font-semibold">Turso Storage</h3>
            <p className="mt-2 text-sm text-muted-foreground">Low-latency libSQL database for history and auth.</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm hover-lift animate-fade-in-up animate-delay-400">
            <h3 className="font-semibold">Mic + TTS</h3>
            <p className="mt-2 text-sm text-muted-foreground">Dictate input and listen to results with one click.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
