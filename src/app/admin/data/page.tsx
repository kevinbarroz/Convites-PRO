"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Search, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RSVP {
    id: string
    name: string
    whatsapp: string
    created_at: string
    invite_id: string
    invites: {
        title: string
    }
}

export default function DataPage() {
    const [rsvps, setRsvps] = useState<RSVP[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            if (!supabase) return
            setLoading(true)
            const { data, error } = await supabase
                .from("rsvps")
                .select(`
                    *,
                    invites (
                        title
                    )
                `)
                .order("created_at", { ascending: false })

            if (error) throw error
            // @ts-ignore
            setRsvps(data || [])
        } catch (error) {
            console.error("Error fetching data:", error)
        } finally {
            setLoading(false)
        }
    }

    const filteredRsvps = rsvps.filter(rsvp =>
        rsvp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rsvp.whatsapp?.includes(searchTerm) ||
        rsvp.invites?.title.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleExport = () => {
        const csvContent = "data:text/csv;charset=utf-8,"
            + "Nome,Whatsapp,Convite,Data\n"
            + filteredRsvps.map(row => `${row.name},${row.whatsapp || ""},${row.invites?.title || ""},${new Date(row.created_at).toLocaleDateString()}`).join("\n")

        const encodedUri = encodeURI(csvContent)
        const link = document.createElement("a")
        link.setAttribute("href", encodedUri)
        link.setAttribute("download", "dados_convidados.csv")
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Dados & Leads</h2>
                    <p className="text-muted-foreground">
                        Visualize todos os convidados que confirmaram presença.
                    </p>
                </div>
                <Button variant="outline" onClick={handleExport}>
                    <Download className="mr-2 h-4 w-4" /> Exportar CSV
                </Button>
            </div>

            <div className="flex items-center py-4">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nome, whatsapp ou convite..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8"
                    />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Confirmados (RSVP)</CardTitle>
                    <CardDescription>
                        Lista geral de todos os convidados cadastrados.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-muted-foreground">Carregando...</div>
                    ) : filteredRsvps.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            {searchTerm ? "Nenhum registro encontrado." : "Nenhum dado disponível ainda."}
                        </div>
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nome</TableHead>
                                        <TableHead>Whatsapp</TableHead>
                                        <TableHead>Convite</TableHead>
                                        <TableHead className="text-right">Data</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredRsvps.map((rsvp) => (
                                        <TableRow key={rsvp.id}>
                                            <TableCell className="font-medium">{rsvp.name}</TableCell>
                                            <TableCell>{rsvp.whatsapp || "-"}</TableCell>
                                            <TableCell>{rsvp.invites?.title || "Desconhecido"}</TableCell>
                                            <TableCell className="text-right">
                                                {new Date(rsvp.created_at).toLocaleDateString()}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
