"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useStore, useUnreadCount } from "@/store/useStore"
import { motion } from "framer-motion" // Added Framer Motion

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
    <Sidebar collapsible="offcanvas" className="border-r border-border/50" {...props}>
      <SidebarHeader className="pb-6 pt-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:p-1.5! hover:bg-transparent">
              <Link href="/" className="flex items-center gap-3">
                {/* Upgraded Logo: Gradient box with glowing shadow */}
                <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/20">
                  <CommandIcon className="size-4 text-primary-foreground" />
                </div>
                {/* Upgraded Typography: Gradient text with tight tracking */}
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-lg font-bold tracking-tight text-transparent">
                  FinFlow
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu className="px-3 gap-1.5">
          {navMain.map((item) => {
            const isActive = pathname === item.url
            return (
              <SidebarMenuItem key={item.title}>
                {/* Added 'group' to handle hover states on child elements */}
                <SidebarMenuButton asChild isActive={isActive} className="relative group h-10 hover:bg-transparent">
                  <Link href={item.url} className="flex items-center gap-3 px-3">
                    
                    {/* The "Luxury" Sliding Active State */}
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active-indicator"
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary"
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Icons dynamically change color based on active/hover state */}
                    <item.icon 
                      className={`relative z-10 size-[18px] shrink-0 transition-colors duration-300 ${
                        isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                      }`} 
                    />
                    
                    <span className={`relative z-10 transition-colors duration-300 font-medium ${
                        isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                    }`}>
                      {item.title}
                    </span>
                    
                    {/* Animated Badge */}
                    {item.badge && item.badge > 0 ? (
                      <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative z-10 ml-auto"
                      >
                        <Badge className="h-5 min-w-5 rounded-full px-1.5 text-[10px] font-bold bg-primary shadow-sm shadow-primary/30 text-primary-foreground">
                          {item.badge > 99 ? "99+" : item.badge}
                        </Badge>
                      </motion.div>
                    ) : null}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}

          {/* Settings / Admin Block */}
          {role === "admin" && (
            <div className="pt-4 mt-2 border-t border-border/50">
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/settings"} className="relative group h-10 hover:bg-transparent">
                  <Link href="/settings" className="flex items-center gap-3 px-3">
                    {pathname === "/settings" && (
                      <motion.div
                        layoutId="sidebar-active-indicator"
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary"
                        initial={false}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <Settings2Icon className={`relative z-10 size-[18px] shrink-0 transition-colors duration-300 ${
                        pathname === "/settings" ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                      }`} 
                    />
                    <span className={`relative z-10 transition-colors duration-300 font-medium ${
                        pathname === "/settings" ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                    }`}>
                      Settings
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </div>
          )}
        </SidebarMenu>

        <div className="mt-auto px-4 pb-4">
          <div className="flex items-center justify-between rounded-xl bg-muted/40 p-3 shadow-inner">
            <span className="text-xs font-medium text-muted-foreground">Appearance</span>
            <ThemeToggle />
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 p-4">
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}