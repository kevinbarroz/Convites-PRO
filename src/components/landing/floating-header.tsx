"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { supabase } from "@/lib/supabase"

export function FloatingHeader() {
    const trackClick = async () => {
        if (supabase) {
            await supabase.from("events").insert({
                type: "cta_click",
                metadata: { page: "home_header" }
            })
        }
    }

    return (
        <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
            <div className="flex items-center gap-4 rounded-full border bg-background/80 p-2 pl-4 pr-2 shadow-lg backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
                <div className="flex items-center gap-2 font-bold text-lg tracking-tighter mr-2 md:mr-4">
                    <Sparkles className="h-4 w-4" />
                    <span className="hidden sm:inline">ConvitesPRO</span>
                </div>

                <div className="hidden md:block text-sm text-muted-foreground border-l pl-4 h-6 content-center">
                    A primeira impressão é a mais importante!
                </div>

                <Link href="https://wa.me/5511999999999" target="_blank" onClick={trackClick}>
                    <Button size="sm" className="rounded-full px-6">
                        Entre em contato! <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </header>
    )
}
