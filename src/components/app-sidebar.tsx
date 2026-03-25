"use client"

import * as React from "react"
import {
    GalleryVerticalEnd,
    SquareTerminal,
    Plus,
    LayoutDashboard,
    Mail,
    Database,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import TeamSwitcher from "@/components/team-switcher"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
} from "@/components/ui/sidebar"

import { Button } from "./ui/button"
import Link from "next/link"

// This is sample data.
const data = {
    user: {
        name: "Kevin Barroz",
        email: "kevin@example.com",
        avatar: "/avatars/shadcn.jpg",
    },
    teams: [
        {
            name: "Convites PRO",
            logo: GalleryVerticalEnd,
            plan: "Enterprise",
        },
    ],
    navMain: [
        {
            title: "Platform",
            url: "#",
            icon: SquareTerminal,
            isActive: true,
            items: [
                {
                    title: "Visão Geral",
                    url: "/admin",
                    icon: LayoutDashboard,
                },
                {
                    title: "Convites",
                    url: "/admin/invites",
                    icon: Mail,
                },
                {
                    title: "Relatórios",
                    url: "/admin/data",
                    icon: Database,
                },
            ],
        },
    ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="icon" variant="inset" {...props}>
            <SidebarHeader>
                <div className="flex items-center gap-2">
                    <TeamSwitcher />
                </div>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            tooltip="Novo Convite"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                        >
                            <Link href="/admin/create">
                                <Plus />
                                <span>Novo Convite</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
