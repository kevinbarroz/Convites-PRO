"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Loader2, Upload } from "lucide-react"
import { toast } from "sonner"

export default function ProfilePage() {
    const [loading, setLoading] = useState(true)
    const [updating, setUpdating] = useState(false)
    const [user, setUser] = useState<any>(null)
    const [name, setName] = useState("")
    const [avatarUrl, setAvatarUrl] = useState("")

    useEffect(() => {
        const getUser = async () => {
            if (!supabase) return
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                setUser(user)
                setName(user.user_metadata?.full_name || "")
                setAvatarUrl(user.user_metadata?.avatar_url || "")
            }
            setLoading(false)
        }
        getUser()
    }, [])

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!supabase || !user) return

        setUpdating(true)
        try {
            const { error } = await supabase.auth.updateUser({
                data: {
                    full_name: name,
                    avatar_url: avatarUrl,
                },
            })

            if (error) throw error
            toast.success("Perfil atualizado com sucesso!")
        } catch (error: any) {
            toast.error("Erro ao atualizar perfil: " + error.message)
        } finally {
            setUpdating(false)
        }
    }

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return
        if (!supabase || !user) return

        const file = e.target.files[0]
        const fileExt = file.name.split('.').pop()
        const filePath = `${user.id}/avatar.${fileExt}`

        setUpdating(true)
        try {
            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file, { upsert: true })

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath)

            setAvatarUrl(publicUrl)
            toast.success("Imagem carregada! Clique em Salvar para confirmar.")
        } catch (error: any) {
            toast.error("Erro ao fazer upload da imagem: " + error.message)
        } finally {
            setUpdating(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-4 p-4">
            <h1 className="text-2xl font-bold tracking-tight">Meu Perfil</h1>
            <Card className="max-w-2xl">
                <CardHeader>
                    <CardTitle>Informações Pessoais</CardTitle>
                    <CardDescription>
                        Atualize seu nome e foto de perfil.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleUpdate} className="space-y-6">
                        <div className="flex items-center gap-6">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={avatarUrl} />
                                <AvatarFallback className="text-lg">
                                    {name?.charAt(0)?.toUpperCase() || "U"}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="avatar" className="cursor-pointer">
                                    <div className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                                        <Upload className="h-4 w-4" />
                                        Alterar foto
                                    </div>
                                    <Input
                                        id="avatar"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleAvatarUpload}
                                        disabled={updating}
                                    />
                                </Label>
                                <p className="text-xs text-muted-foreground">
                                    JPG, GIF ou PNG. Max 2MB.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="name">Nome Completo</Label>
                            <Input
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Seu nome"
                                disabled={updating}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                value={user?.email || ""}
                                disabled
                                className="bg-muted"
                            />
                            <p className="text-xs text-muted-foreground">
                                O email não pode ser alterado.
                            </p>
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={updating}>
                                {updating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Salvar Alterações
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
