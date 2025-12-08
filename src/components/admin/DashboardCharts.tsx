"use client"

import { useMemo } from "react"
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { format, parseISO, startOfDay, eachDayOfInterval, subDays, isSameDay } from "date-fns"
import { ptBR } from "date-fns/locale"

interface Event {
    id: string
    created_at: string
    type: "view" | "cta_click" | "rsvp"
    invite_id?: string
}

interface DashboardChartsProps {
    events: Event[]
    dateRange: "24h" | "7d" | "30d" | "90d"
}

export function DashboardCharts({ events, dateRange }: DashboardChartsProps) {
    const chartData = useMemo(() => {
        const now = new Date()
        let startDate = subDays(now, 7) // Default 7d

        if (dateRange === "24h") startDate = subDays(now, 1)
        if (dateRange === "30d") startDate = subDays(now, 30)
        if (dateRange === "90d") startDate = subDays(now, 90)

        // Generate all days in interval to ensure we have 0s for missing days
        const days = eachDayOfInterval({
            start: startDate,
            end: now
        })

        return days.map(day => {
            const dayEvents = events.filter(e => isSameDay(parseISO(e.created_at), day))
            return {
                date: format(day, "dd/MM", { locale: ptBR }),
                fullDate: format(day, "dd 'de' MMMM", { locale: ptBR }),
                views: dayEvents.filter(e => e.type === "view").length,
                inviteClicks: dayEvents.filter(e => e.type === "cta_click" && e.invite_id).length,
                homeClicks: dayEvents.filter(e => e.type === "cta_click" && !e.invite_id).length,
                rsvps: dayEvents.filter(e => e.type === "rsvp").length,
            }
        })
    }, [events, dateRange])

    const totals = useMemo(() => {
        return {
            views: events.filter(e => e.type === "view").length,
            inviteClicks: events.filter(e => e.type === "cta_click" && e.invite_id).length,
            homeClicks: events.filter(e => e.type === "cta_click" && !e.invite_id).length,
            rsvps: events.filter(e => e.type === "rsvp").length,
        }
    }, [events])

    return (
        <div className="space-y-6">
            {/* Totals Cards for the selected period */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Visualizações</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totals.views}</div>
                        <p className="text-xs text-muted-foreground">No período</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Cliques (Convites)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totals.inviteClicks}</div>
                        <p className="text-xs text-muted-foreground">Convidados</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Cliques (Home)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totals.homeClicks}</div>
                        <p className="text-xs text-muted-foreground">Anúncios/Marketing</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Confirmações</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totals.rsvps}</div>
                        <p className="text-xs text-muted-foreground">No período</p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Visualizações vs Cliques</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorInviteClicks" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorHomeClicks" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                                    <XAxis
                                        dataKey="date"
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `${value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: "hsl(var(--popover))", borderColor: "hsl(var(--border))", color: "hsl(var(--popover-foreground))" }}
                                        labelStyle={{ color: "hsl(var(--popover-foreground))" }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="views"
                                        stroke="hsl(var(--chart-1))"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorViews)"
                                        name="Visualizações"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="inviteClicks"
                                        stroke="hsl(var(--chart-2))"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorInviteClicks)"
                                        name="Cliques (Convites)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="homeClicks"
                                        stroke="hsl(var(--chart-3))"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorHomeClicks)"
                                        name="Cliques (Home)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Conversão de RSVPs</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                                    <XAxis
                                        dataKey="date"
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `${value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: "hsl(var(--popover))", borderColor: "hsl(var(--border))", color: "hsl(var(--popover-foreground))" }}
                                        labelStyle={{ color: "hsl(var(--popover-foreground))" }}
                                    />
                                    <Bar
                                        dataKey="rsvps"
                                        fill="hsl(var(--chart-4))"
                                        radius={[4, 4, 0, 0]}
                                        name="Confirmações"
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
