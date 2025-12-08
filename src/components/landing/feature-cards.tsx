"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Image as ImageIcon, MousePointerClick, Video } from "lucide-react"
import Link from "next/link"

export function FeatureCards() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-zinc-950">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid gap-8 md:grid-cols-3">
                    {/* Card 1: Static */}
                    <Card className="relative flex flex-col bg-zinc-900/50 border-zinc-800 overflow-hidden group hover:border-zinc-700 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="items-center text-center pb-2">
                            <div className="p-3 rounded-xl bg-zinc-800/50 mb-4 text-purple-400">
                                <ImageIcon className="h-8 w-8" />
                            </div>
                            <CardTitle className="text-xl font-bold text-white">
                                Convites Estáticos
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-center text-zinc-400 flex-1">
                            <p>
                                Simplicidade e elegância. Personalizados com o tema da festa, oferecendo um toque clássico para qualquer ocasião.
                            </p>
                        </CardContent>
                        <CardFooter className="justify-center pb-8">
                            <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 text-white">
                                Saiba mais
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Card 2: Interactive (Featured) */}
                    <div className="relative group">
                        {/* Border Beam Effect */}
                        <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-75 blur-sm animate-border-beam" />

                        <Card className="relative flex flex-col h-full bg-zinc-900 border-yellow-500/50 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-transparent" />

                            <CardHeader className="items-center text-center pb-2 relative z-10">
                                <div className="p-4 rounded-xl bg-yellow-500/20 mb-4 text-yellow-400">
                                    <MousePointerClick className="h-10 w-10" />
                                </div>
                                <CardTitle className="text-2xl font-bold text-white">
                                    Convites Interativos
                                </CardTitle>
                                <span className="text-xs font-medium px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                                    Mais Popular
                                </span>
                            </CardHeader>
                            <CardContent className="text-center text-zinc-300 flex-1 relative z-10">
                                <p className="font-medium">
                                    Muito mais que apenas um convite.
                                </p>
                                <p className="mt-2 text-sm text-zinc-400">
                                    Galeria de fotos, localização integrada, confirmação de presença pelo WhatsApp e muito mais. Uma experiência completa!
                                </p>
                            </CardContent>
                            <CardFooter className="justify-center pb-8 relative z-10">
                                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8">
                                    Pedir agora
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>

                    {/* Card 3: Video */}
                    <Card className="relative flex flex-col bg-zinc-900/50 border-zinc-800 overflow-hidden group hover:border-zinc-700 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="items-center text-center pb-2">
                            <div className="p-3 rounded-xl bg-zinc-800/50 mb-4 text-blue-400">
                                <Video className="h-8 w-8" />
                            </div>
                            <CardTitle className="text-xl font-bold text-white">
                                Convites com Vídeo
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-center text-zinc-400 flex-1">
                            <p>
                                Personalização e emoção. Acrescente um toque especial com vídeos personalizados que conectam seus convidados.
                            </p>
                        </CardContent>
                        <CardFooter className="justify-center pb-8">
                            <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 text-white">
                                Saiba mais
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    )
}
