"use client"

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
} from "lucide-react"

const TYPE_CONFIG: Record<string, { icon: any; color: string; bg: string }> = {
    transaction_add: { icon: PlusCircleIcon, color: "text-emerald-600", bg: "bg-emerald-100 dark:bg-emerald-900" },
    transaction_edit: { icon: PencilIcon, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900" },
    transaction_delete: { icon: DeleteIcon, color: "text-red-600", bg: "bg-red-100 dark:bg-red-900" },
    role_change: { icon: ShieldIcon, color: "text-purple-600", bg: "bg-purple-100 dark:bg-purple-900" },
    feature_change: { icon: ToggleLeftIcon, color: "text-amber-600", bg: "bg-amber-100 dark:bg-amber-900" },
}

function NotificationsContent() {
    const notifications = useStore((s) => s.notifications)
    const role = useStore((s) => s.role)
    const markAllRead = useStore((s) => s.markAllRead)
    const markRead = useStore((s) => s.markRead)
    const clearNotifications = useStore((s) => s.clearNotifications)

    // Viewers only see feature_change and role_change; admins see everything
    const visible = role === "admin"
        ? notifications
        : notifications.filter((n) => n.type === "feature_change" || n.type === "role_change")

    const unreadCount = visible.filter((n) => !n.read).length

    if (visible.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <BellIcon className="size-12 text-muted-foreground mb-4 opacity-30" />
                <h3 className="text-lg font-semibold">All caught up!</h3>
                <p className="text-muted-foreground text-sm mt-1">No notifications yet.</p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground">{visible.length} notifications</p>
                    {unreadCount > 0 && (
                        <Badge variant="secondary">{unreadCount} unread</Badge>
                    )}
                </div>
                <div className="flex gap-2">
                    {unreadCount > 0 && (
                        <Button variant="outline" size="sm" onClick={markAllRead}>
                            <CheckCheckIcon className="size-4" />
                            Mark all read
                        </Button>
                    )}
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={clearNotifications}>
                        <Trash2Icon className="size-4" />
                        Clear all
                    </Button>
                </div>
            </div>

            <div className="space-y-2">
                {visible.map((notif) => {
                    const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.feature_change
                    const Icon = config.icon

                    return (
                        <Card
                            key={notif.id}
                            className={`cursor-pointer transition-colors ${!notif.read ? "border-primary/30 bg-primary/5" : ""}`}
                            onClick={() => markRead(notif.id)}
                        >
                            <CardContent className="flex items-start gap-3 py-3 px-4">
                                <div className={`p-2 rounded-lg flex-shrink-0 ${config.bg}`}>
                                    <Icon className={`size-4 ${config.color}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm">{notif.message}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        {notif.actor && (
                                            <span className="text-xs text-muted-foreground">{notif.actor}</span>
                                        )}
                                        <ArrowRightIcon className="size-3 text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground">{formatDate(notif.timestamp, "relative")}</span>
                                    </div>
                                </div>
                                {!notif.read && (
                                    <span className="size-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                                )}
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}

export default function NotificationsPage() {
    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "calc(var(--spacing) * 72)",
                    "--header-height": "calc(var(--spacing) * 12)",
                } as React.CSSProperties
            }
        >
            <AppSidebar variant="inset" />
            <SidebarInset>
                <SiteHeader title="Notifications" />
                <div className="flex flex-1 flex-col">
                    <div className="flex flex-col gap-4 p-4 md:p-6">
                        <div>
                            <h2 className="text-xl font-semibold">Notifications</h2>
                            <p className="text-sm text-muted-foreground">Activity feed and system alerts</p>
                        </div>
                        <NotificationsContent />
                    </div>
                </div>
            </SidebarInset>
            <Toaster richColors />
        </SidebarProvider>
    )
}