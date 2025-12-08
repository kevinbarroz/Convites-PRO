"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

import { Plus, Eye, Users, Trash2, ExternalLink, Edit, Smartphone, Monitor, Calendar, Download, Activity } from "lucide-react"
import { DashboardCharts } from "@/components/admin/DashboardCharts"
import { subDays } from "date-fns"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Invite {
    id: string
    title: string
    slug: string
    views_count: number
    cta_clicks?: number
    created_at: string
}

export default function AdminDashboard() {
    const [invites, setInvites] = useState<Invite[]>([])
    const [events, setEvents] = useState<any[]>([])
    const [dateRange, setDateRange] = useState<"24h" | "7d" | "30d" | "90d">("7d")
    const [loading, setLoading] = useState(true)
    const [previewInvite, setPreviewInvite] = useState<Invite | null>(null)

    // Details Modal State
    const [detailsInvite, setDetailsInvite] = useState<Invite | null>(null)
    const [detailsRsvps, setDetailsRsvps] = useState<any[]>([])
    const [detailsLoading, setDetailsLoading] = useState(false)

    const handleOpenDetails = async (invite: Invite) => {
        setDetailsInvite(invite)
        setDetailsLoading(true)
        setDetailsRsvps([])

        try {
            if (!supabase) return
            const { data, error } = await supabase
                .from("rsvps")
                .select("*")
                .eq("invite_id", invite.id)
                .order("created_at", { ascending: false })

            if (error) throw error
            setDetailsRsvps(data || [])
        } catch (error) {
            console.error("Error fetching details:", error)
        } finally {
            setDetailsLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [dateRange])

    const fetchData = async () => {
        try {
            if (!supabase) return
            setLoading(true)

            // Fetch invites
            const { data: invitesData, error: invitesError } = await supabase
                .from("invites")
                .select("*")
                .order("created_at", { ascending: false })

            if (invitesError) throw invitesError
            setInvites(invitesData || [])

            // Calculate start date for events
            const now = new Date()
            let startDate = subDays(now, 7)
            if (dateRange === "24h") startDate = subDays(now, 1)
            if (dateRange === "30d") startDate = subDays(now, 30)
            if (dateRange === "90d") startDate = subDays(now, 90)

            // Fetch events
            const { data: eventsData, error: eventsError } = await supabase
                .from("events")
                .select("*")
                .gte("created_at", startDate.toISOString())
                .order("created_at", { ascending: true })

            if (eventsError) throw eventsError
            setEvents(eventsData || [])

        } catch (error) {
            console.error("Error fetching data:", error)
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
            fetchData()
        } catch (error) {
            console.error("Error deleting invite:", error)
        }
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <HoverCard openDelay={0} closeDelay={0}>
                        <HoverCardTrigger asChild>
                            <Button variant="outline" size="icon" className="rounded-full">
                                <Activity className="h-4 w-4" />
                            </Button>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-80" align="end">
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold">Atividade Recente</h4>
                                <div className="space-y-4">
                                    {events.slice(0, 5).map((event, i) => (
                                        <div key={i} className="flex items-center">
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium leading-none">
                                                    {event.type === 'view' ? 'Visualização' :
                                                        event.type === 'cta_click' ? 'Clique no Botão' :
                                                            event.type === 'rsvp' ? 'Confirmação de Presença' : event.type}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {new Date(event.created_at).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    {events.length === 0 && (
                                        <div className="text-sm text-muted-foreground">
                                            Nenhuma atividade recente.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </HoverCardContent>
                    </HoverCard>

                    <div className="flex bg-muted rounded-lg p-1">
                        {(["24h", "7d", "30d", "90d"] as const).map((range) => (
                            <button
                                key={range}
                                onClick={() => setDateRange(range)}
                                className={`px-3 py-1 text-sm rounded-md transition-colors ${dateRange === range
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {range === "24h" ? "24h" : range === "7d" ? "7 Dias" : range === "30d" ? "30 Dias" : "3 Meses"}
                            </button>
                        ))}
                    </div>
                    <Link href="/admin/create">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> Novo Convite
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="space-y-4">
                {/* Row 1: Metric Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total de Convites
                            </CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{invites.length}</div>
                            <p className="text-xs text-muted-foreground">
                                +{invites.filter(i => new Date(i.created_at) > subDays(new Date(), 30)).length} este mês
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Visualizações Totais
                            </CardTitle>
                            <Eye className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {events.filter(e => e.type === 'view').length}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                No período selecionado
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Cliques no CTA
                            </CardTitle>
                            <Smartphone className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {events.filter(e => e.type === 'cta_click').length}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Conversão de botões
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Confirmações (RSVP)
                            </CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {events.filter(e => e.type === 'rsvp').length}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Presenças confirmadas
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Row 2: Charts */}
                <div className="grid gap-4 md:grid-cols-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <DashboardCharts events={events} dateRange={dateRange} />
                        </CardContent>
                    </Card>
                </div>

                {/* Row 3: Invites List */}
                <Card>
                    <CardHeader>
                        <CardTitle>Seus Convites</CardTitle>
                        <CardDescription>
                            Gerencie seus convites ativos.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {invites.length === 0 ? (
                                <div className="text-zinc-500">Nenhum convite criado ainda.</div>
                            ) : (
                                invites.map((invite) => (
                                    <div key={invite.id} className="flex items-center">
                                        <Avatar className="h-9 w-9">
                                            <AvatarFallback>
                                                {invite.title.substring(0, 2).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="ml-4 space-y-1">
                                            <p className="text-sm font-medium leading-none">{invite.title}</p>
                                            <p className="text-sm text-muted-foreground">
                                                /{invite.slug}
                                            </p>
                                        </div>
                                        <div className="ml-auto font-medium flex items-center gap-2">
                                            <div className="text-sm text-muted-foreground mr-4">
                                                {invite.views_count} views
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => setPreviewInvite(invite)}
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleOpenDetails(invite)}
                                            >
                                                <Users className="h-4 w-4" />
                                            </Button>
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

            {/* Preview Modal */}
            <Dialog open={!!previewInvite} onOpenChange={(open) => !open && setPreviewInvite(null)}>
                <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0 gap-0">
                    <DialogHeader className="p-4 border-b">
                        <DialogTitle>Visualizando: {previewInvite?.title}</DialogTitle>
                    </DialogHeader>
                    <div className="flex-1 overflow-hidden relative bg-muted/50">
                        <iframe
                            src={`/${previewInvite?.slug}`}
                            className="w-full h-full"
                            title="Preview"
                        />
                    </div>
                    <div className="p-2 flex justify-center gap-4 text-sm text-muted-foreground border-t bg-background">
                        <span className="flex items-center gap-1">
                            <Monitor className="h-4 w-4" /> Desktop
                        </span>
                        <span className="flex items-center gap-1">
                            <Smartphone className="h-4 w-4" /> Mobile (Redimensione a janela)
                        </span>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Details Modal */}
            <Dialog open={!!detailsInvite} onOpenChange={(open) => !open && setDetailsInvite(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Relatório: {detailsInvite?.title}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 mt-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Card>
                                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                                    <Eye className="h-5 w-5 text-muted-foreground mb-2" />
                                    <div className="text-2xl font-bold">{detailsInvite?.views_count || 0}</div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Visualizações</div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                                    <Users className="h-5 w-5 text-muted-foreground mb-2" />
                                    <div className="text-2xl font-bold">{detailsRsvps.length}</div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Confirmados</div>
                                </CardContent>
                            </Card>
                            <Card className="col-span-2">
                                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                                    <Smartphone className="h-5 w-5 text-muted-foreground mb-2" />
                                    <div className="text-2xl font-bold">{detailsInvite?.cta_clicks || 0}</div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Cliques CTA</div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-medium flex items-center gap-2">
                                <Users className="h-4 w-4" /> Lista de Presença
                            </h3>

                            {detailsLoading ? (
                                <div className="text-center py-8 text-muted-foreground">Carregando lista...</div>
                            ) : detailsRsvps.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground border border-dashed rounded-lg">
                                    Ninguém confirmou presença ainda.
                                </div>
                            ) : (
                                <div className="border rounded-lg overflow-hidden max-h-[300px] overflow-y-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-muted text-muted-foreground font-medium sticky top-0">
                                            <tr>
                                                <th className="px-4 py-3">Nome</th>
                                                <th className="px-4 py-3">Whatsapp</th>
                                                <th className="px-4 py-3 text-right">Data</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y bg-background">
                                            {detailsRsvps.map((rsvp) => (
                                                <tr key={rsvp.id} className="hover:bg-muted/50 transition-colors">
                                                    <td className="px-4 py-3 font-medium">{rsvp.name}</td>
                                                    <td className="px-4 py-3 text-muted-foreground">{rsvp.whatsapp || "-"}</td>
                                                    <td className="px-4 py-3 text-right text-muted-foreground text-xs">
                                                        {new Date(rsvp.created_at).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
