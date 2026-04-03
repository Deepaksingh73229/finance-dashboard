"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useStore, useUnreadCount } from "@/store/useStore"

import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  LayoutDashboardIcon,
  ListIcon,
  ChartBarIcon,
  Settings2Icon,
  BellIcon,
  CommandIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/themes/theme-toggle"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const role = useStore((s) => s.role)
  const unreadCount = useUnreadCount()

  const navMain = [
    { title: "Dashboard", url: "/", icon: LayoutDashboardIcon },
    { title: "Transactions", url: "/transactions", icon: ListIcon },
    { title: "Insights", url: "/insights", icon: ChartBarIcon },
    { title: "Notifications", url: "/notifications", icon: BellIcon, badge: unreadCount },
  ]

  const user = {
    name: role === "admin" ? "Admin User" : "Viewer",
    email: role === "admin" ? "admin@finflow.app" : "viewer@finflow.app",
    avatar: "",
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:p-1.5!">
              <Link href="/">
                <CommandIcon className="size-5!" />
                <span className="text-base font-semibold">FinFlow</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu className="px-2 gap-0.5">
          {navMain.map((item) => {
            const isActive = pathname === item.url
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={isActive}>
                  <Link href={item.url} className="flex items-center gap-2">
                    <item.icon className="size-4 shrink-0" />
                    <span>{item.title}</span>
                    {item.badge && item.badge > 0 ? (
                      <Badge className="ml-auto h-5 min-w-5 rounded-full px-1 text-xs bg-primary text-primary-foreground">
                        {item.badge > 99 ? "99+" : item.badge}
                      </Badge>
                    ) : null}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}

          {role === "admin" && (
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/settings"}>
                <Link href="/settings">
                  <Settings2Icon className="size-4 shrink-0" />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>

        <div className="mt-auto px-4 pb-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1 px-1">
            <span>Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}