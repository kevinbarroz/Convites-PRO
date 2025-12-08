"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            if (!supabase) {
                throw new Error("Supabase não está configurado. Verifique as variáveis de ambiente.")
            }

            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) throw error

            router.push("/admin")
            router.refresh()
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
            <div className="flex items-center justify-center py-12">
                <div className="mx-auto grid w-[350px] gap-6">
                    <div className="grid gap-2 text-center">
                        <h1 className="text-3xl font-bold">Admin Login</h1>
                        <p className="text-balance text-muted-foreground">
                            Entre com seu email para acessar o painel
                        </p>
                    </div>
                    <form onSubmit={handleLogin} className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center">
                                <Label htmlFor="password">Senha</Label>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        {error && (
                            <div className="text-sm text-red-500 text-center">{error}</div>
                        )}
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                "Entrar"
                            )}
                        </Button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        <Link href="/" className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary">
                            <ArrowLeft className="h-4 w-4" />
                            Voltar para o site
                        </Link>
                    </div>
                </div>
            </div>
            <div className="hidden bg-zinc-900 lg:block">
                <div className="h-full w-full flex flex-col justify-between p-10 text-white">
                    <div className="flex items-center gap-2 font-bold text-lg">
                        <Sparkles className="h-5 w-5" />
                        <span>ConvitesPRO</span>
                    </div>
                    <div className="space-y-4">
                        <blockquote className="space-y-2">
                            <p className="text-lg">
                                &ldquo;A plataforma transformou a maneira como gerenciamos nossos eventos. Simplesmente incrível.&rdquo;
                            </p>
                            <footer className="text-sm text-zinc-400">Sofia Davis</footer>
                        </blockquote>
                    </div>
                </div>
            </div>
        </div>
    )
}
