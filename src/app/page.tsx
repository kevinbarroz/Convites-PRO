"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, Sparkles, Lock, Smartphone } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { FloatingHeader } from "@/components/landing/floating-header"
import { HeroCarousel } from "@/components/landing/hero-carousel"
import { FeatureCards } from "@/components/landing/feature-cards"

export default function Home() {
  const trackClick = async () => {
    if (supabase) {
      await supabase.from("events").insert({
        type: "cta_click",
        metadata: { page: "home" }
      })
      // Keep legacy counter
      await supabase.rpc("increment_home_cta_clicks")
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <FloatingHeader />
      <main className="flex-1">
        <section className="w-full pt-32 pb-12 md:pb-24 lg:pb-32 flex flex-col items-center justify-center text-center px-4 md:px-6 overflow-hidden">
          <div className="space-y-6 max-w-4xl relative z-10">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">
              Seus momentos especiais merecem um convite inesquecível.
            </h1>
            <p className="mx-auto max-w-[700px] text-zinc-400 md:text-xl">
              Crie convites digitais interativos que encantam seus convidados. Design premium, confirmação de presença em tempo real e total facilidade para você.
            </p>
            <div className="space-x-4 pt-4">
              <Link href="https://wa.me/5511999999999" target="_blank" onClick={trackClick}>
                <Button size="lg" className="rounded-full px-8 h-12 text-base">
                  Criar meu convite agora <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="w-full mt-12 md:mt-0 relative z-0">
            <HeroCarousel />
          </div>
        </section>

        <FeatureCards />

        <section className="w-full py-12 md:py-24 lg:py-32 flex flex-col items-center justify-center text-center px-4 md:px-6">
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Como funciona?
            </h2>
            <div className="grid gap-8 md:grid-cols-3 pt-8 text-left">
              <div className="flex flex-col gap-2 p-4 border border-zinc-800 rounded-xl bg-zinc-900/20">
                <span className="text-4xl font-bold text-zinc-700">01</span>
                <h3 className="text-xl font-bold">Design</h3>
                <p className="text-zinc-400">
                  Nós criamos o design exclusivo do seu convite seguindo sua identidade.
                </p>
              </div>
              <div className="flex flex-col gap-2 p-4 border border-zinc-800 rounded-xl bg-zinc-900/20">
                <span className="text-4xl font-bold text-zinc-700">02</span>
                <h3 className="text-xl font-bold">Link</h3>
                <p className="text-zinc-400">
                  Você recebe um link personalizado (ex: convites.pro/casamento-ana).
                </p>
              </div>
              <div className="flex flex-col gap-2 p-4 border border-zinc-800 rounded-xl bg-zinc-900/20">
                <span className="text-4xl font-bold text-zinc-700">03</span>
                <h3 className="text-xl font-bold">Envio</h3>
                <p className="text-zinc-400">
                  Envie pelo WhatsApp. Seus convidados confirmam presença em segundos.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="py-6 w-full shrink-0 flex flex-col items-center gap-2 px-4 md:px-6 border-t border-zinc-800">
        <p className="text-xs text-center text-zinc-500">
          © 2024 ConvitesPRO. Todos os direitos reservados.
        </p>
        <Link href="/login" className="text-[10px] text-zinc-700 hover:text-zinc-500 transition-colors">
          Admin
        </Link>
      </footer>
    </div>
  )
}
