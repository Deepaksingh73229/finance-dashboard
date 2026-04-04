"use client"

import { motion, AnimatePresence } from "framer-motion"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { useStore } from "@/store/useStore"
import { formatDate } from "@/utils/helpers"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
    BellIcon,
    CheckCheckIcon,
    Trash2Icon,
    PlusCircleIcon,
    PencilIcon,
    Trash2Icon as DeleteIcon,
    ShieldIcon,
    ToggleLeftIcon,
    ArrowRightIcon,
    SparklesIcon,
} from "lucide-react"

// Upgraded config with richer linears and shadow mappings
const TYPE_CONFIG: Record<string, { icon: any; color: string; bg: string }> = {
    transaction_add: { icon: PlusCircleIcon, color: "text-emerald-500", bg: "bg-emerald-500/15 ring-1 ring-emerald-500/20" },
    transaction_edit: { icon: PencilIcon, color: "text-blue-500", bg: "bg-blue-500/15 ring-1 ring-blue-500/20" },
    transaction_delete: { icon: DeleteIcon, color: "text-rose-500", bg: "bg-rose-500/15 ring-1 ring-rose-500/20" },
    role_change: { icon: ShieldIcon, color: "text-indigo-500", bg: "bg-indigo-500/15 ring-1 ring-indigo-500/20" },
    feature_change: { icon: ToggleLeftIcon, color: "text-amber-500", bg: "bg-amber-500/15 ring-1 ring-amber-500/20" },
}

type NotificationItem = {
    id: string
    type: string
    read: boolean
    message: string
    actor?: string
    timestamp: string | number | Date
}

function NotificationsContent() {
    const notifications = useStore((s) => s.notifications) as NotificationItem[]
    const role = useStore((s) => s.role)
    const markAllRead = useStore((s) => s.markAllRead)
    const markRead = useStore((s) => s.markRead)
    const clearNotifications = useStore((s) => s.clearNotifications)

    const visible = role === "admin"
        ? notifications
        : notifications.filter((n) => n.type === "feature_change" || n.type === "role_change")

    const unreadCount = visible.filter((n) => !n.read).length

    if (visible.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="flex flex-col items-center justify-center py-32 text-center"
            >
                <div className="relative mb-6">
                    <div className="absolute inset-0 animate-pulse rounded-full bg-primary/20 blur-2xl" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-border/50 bg-background/50 shadow-2xl backdrop-blur-xl">
                        <SparklesIcon className="size-8 text-primary" />
                    </div>
                </div>
                <h3 className="text-xl font-bold tracking-tight">Inbox Zero</h3>
                <p className="mt-2 text-sm text-muted-foreground">You're all caught up. No new alerts to display.</p>
            </motion.div>
        )
    }

    return (
        <div className="flex flex-col gap-6 max-w-3xl">
            <div className="flex items-center justify-between border-b border-border/40 pb-4">
                <div className="flex items-center gap-3">
                    <p className="text-sm font-medium text-foreground">{visible.length} Total</p>
                    {unreadCount > 0 && (
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 tracking-tight">
                            {unreadCount} Unread
                        </Badge>
                    )}
                </div>
                <div className="flex gap-3">
                    {unreadCount > 0 && (
                        <Button variant="outline" size="sm" onClick={markAllRead} className="h-8 shadow-sm transition-all hover:bg-primary/5 hover:text-primary">
                            <CheckCheckIcon className="mr-1.5 size-3.5" />
                            Mark all read
                        </Button>
                    )}
                    <Button variant="ghost" size="sm" className="h-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors" onClick={clearNotifications}>
                        <Trash2Icon className="mr-1.5 size-3.5" />
                        Clear all
                    </Button>
                </div>
            </div>

            <motion.div layout className="space-y-3">
                {/* AnimatePresence handles the exit animations when items are cleared */}
                <AnimatePresence mode="popLayout">
                    {visible.map((notif) => {
                        const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.feature_change
                        const Icon = config.icon

                        return (
                            <motion.div
                                layout
                                key={notif.id}
                                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            >
                                <Card
                                    className={`group relative cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-md ${!notif.read
                                            ? "border-primary/30 bg-primary/[0.02] shadow-sm"
                                            : "border-border/40 bg-background/50 hover:bg-background"
                                        }`}
                                    onClick={() => markRead(notif.id)}
                                >
                                    {/* Luxury Unread Indicator Ribbon */}
                                    {!notif.read && (
                                        <motion.div
                                            layoutId="unread-ribbon"
                                            className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary to-primary/50"
                                        />
                                    )}

                                    <CardContent className="flex items-start gap-4 p-4">
                                        <div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-inner transition-transform duration-300 group-hover:scale-105 ${config.bg}`}>
                                            <Icon className={`size-4.5 ${config.color}`} />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <p className={`text-sm tracking-tight transition-colors ${!notif.read ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                                                {notif.message}
                                            </p>
                                            <div className="flex items-center gap-2 mt-2 opacity-80">
                                                {notif.actor && (
                                                    <span className="text-[11px] font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md">
                                                        {notif.actor}
                                                    </span>
                                                )}
                                                {notif.actor && <ArrowRightIcon className="size-3 text-muted-foreground/50" />}
                                                {/* Using the jetbrains mono font we set up for precise timestamps */}
                                                <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
                                                    {formatDate(notif.timestamp, "relative")}
                                                </span>
                                            </div>
                                        </div>

                                        {!notif.read && (
                                            <div className="flex shrink-0 items-center justify-center">
                                                <span className="relative flex size-2.5">
                                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50"></span>
                                                    <span className="relative inline-flex size-2.5 rounded-full bg-primary"></span>
                                                </span>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )
                    })}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}

export default function NotificationsPage() {
    return (
        <SidebarProvider
            style={{
                "--sidebar-width": "calc(var(--spacing) * 72)",
                "--header-height": "calc(var(--spacing) * 12)",
            } as React.CSSProperties}
        >
            <AppSidebar variant="inset" />
            <SidebarInset className="bg-linear-to-br from-background via-background to-muted/20">
                <SiteHeader title="Notifications" />
                <div className="flex flex-1 flex-col">
                    <div className="flex flex-col gap-6 p-4 md:p-8 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <h2 className="text-2xl font-bold tracking-tight">Inbox</h2>
                            <p className="text-sm text-muted-foreground mt-1">Review your workspace activity and alerts.</p>
                        </motion.div>
                        <NotificationsContent />
                    </div>
                </div>
            </SidebarInset>
            <Toaster richColors />
        </SidebarProvider>
    )
}