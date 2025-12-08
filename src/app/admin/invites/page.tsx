"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Eye, Edit, Trash2, Plus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Invite {
    id: string
    title: string
    slug: string
    views_count: number
    created_at: string
}

export default function InvitesPage() {
    const [invites, setInvites] = useState<Invite[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")

    useEffect(() => {
        fetchInvites()
    }, [])

    const fetchInvites = async () => {
        try {
            if (!supabase) return
            setLoading(true)
            const { data, error } = await supabase
                .from("invites")
                .select("*")
                .order("created_at", { ascending: false })

            if (error) throw error
            setInvites(data || [])
        } catch (error) {
            console.error("Error fetching invites:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Tem certeza que deseja excluir este convite?")) return

        try {
            if (!supabase) return
            const { error } = await supabase.from("invites").delete().eq("id", id)
            if (error) throw error
            fetchInvites()
        } catch (error) {
            console.error("Error deleting invite:", error)
        }
    }

    const filteredInvites = invites.filter(invite =>
        invite.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invite.slug.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Meus Convites</h2>
                    <p className="text-muted-foreground">
                        Gerencie todos os seus convites criados.
                    </p>
                </div>
                <Link href="/admin/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Novo Convite
                    </Button>
                </Link>
            </div>

            <div className="flex items-center py-4">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Buscar convites..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8"
                    />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lista de Convites</CardTitle>
                    <CardDescription>
                        Você tem {invites.length} convites no total.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-8">
                        {loading ? (
                            <div className="text-center py-8 text-muted-foreground">Carregando...</div>
                        ) : filteredInvites.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                                {searchTerm ? "Nenhum convite encontrado." : "Nenhum convite criado ainda."}
                            </div>
                        ) : (
                            filteredInvites.map((invite) => (
                                <div key={invite.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <Avatar className="h-9 w-9">
                                            <AvatarFallback>
                                                {invite.title.substring(0, 2).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">{invite.title}</p>
                                            <p className="text-sm text-muted-foreground">
                                                /{invite.slug}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="text-sm text-muted-foreground mr-4 hidden md:block">
                                            {new Date(invite.created_at).toLocaleDateString()}
                                        </div>
                                        <div className="text-sm text-muted-foreground mr-4">
                                            {invite.views_count} views
                                        </div>
                                        <Link href={`/${invite.slug}`} target="_blank">
                                            <Button variant="ghost" size="icon">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Link href={`/admin/edit/${invite.id}`}>
                                            <Button variant="ghost" size="icon">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() => handleDelete(invite.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
