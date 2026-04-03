"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useStore, useUnreadCount } from "@/store/useStore"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { BellIcon, ShieldCheckIcon, EyeIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface SiteHeaderProps {
  title?: string
}

export function SiteHeader({ title = "Dashboard" }: SiteHeaderProps) {
  const role = useStore((s) => s.role)
  const unreadCount = useUnreadCount()

  // Upgraded to sticky positioning with deep backdrop blur. 
  // This ensures the header floats beautifully over scrolling content.
  return (
    <header className="sticky top-0 z-40 flex h-(--header-height) shrink-0 items-center gap-2 border-b border-border/40 bg-background/60 backdrop-blur-xl transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-2 px-4 lg:gap-4 lg:px-6">

        <SidebarTrigger className="-ml-1 transition-colors hover:bg-muted/50" />
        <Separator orientation="vertical" className="mx-1 h-5 bg-border/50" />

        {/* Subtle entrance animation for the page title */}
        <motion.h1
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="text-lg font-bold tracking-tight text-foreground"
        >
          {title}
        </motion.h1>

        <div className="ml-auto flex items-center gap-4">

          {/* Luxury Session/Role Indicator 
            Replaces the basic text with a structured, technical pill 
          */}
          <div className="hidden items-center gap-2 rounded-full border border-border/50 bg-muted/20 pl-1.5 pr-3 py-1 sm:flex backdrop-blur-sm transition-colors hover:bg-muted/40">
            <div className="flex size-5 items-center justify-center rounded-full bg-background shadow-sm border border-border/50">
              {role === "admin" ? (
                <ShieldCheckIcon className="size-3 text-primary" />
              ) : (
                <EyeIcon className="size-3 text-muted-foreground" />
              )}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                Session
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-tight text-foreground">
                {role}
              </span>
            </div>
          </div>

          {/* Enhanced Notification Bell */}
          <Button
            variant="ghost"
            size="icon"
            className="relative overflow-visible rounded-full hover:bg-muted/50 transition-colors"
            asChild
          >
            <Link href="/notifications">
              {/* The "Haptic" hover effect: rings if unread, just scales if empty */}
              <motion.div
                whileHover={unreadCount > 0 ? { rotate: [0, -15, 15, -15, 15, 0] } : { scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <BellIcon className="size-[18px] text-muted-foreground transition-colors hover:text-foreground" />
              </motion.div>

              {unreadCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="absolute -right-0.5 -top-0.5"
                >
                  {/* Subtle pulsing radar ring behind the badge */}
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40"></span>

                  {/* Badge with a background-colored border to "cut out" of the bell icon */}
                  <Badge className="relative flex h-4.5 min-w-[18px] items-center justify-center rounded-full border-2 border-background bg-primary px-1 text-[9px] font-bold text-primary-foreground shadow-sm">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </Badge>
                </motion.div>
              )}
            </Link>
          </Button>

        </div>
      </div>
    </header>
  )
}