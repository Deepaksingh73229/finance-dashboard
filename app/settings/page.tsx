"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { useStore } from "@/store/useStore"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShieldAlertIcon, PlusCircleIcon, PencilIcon, Trash2Icon, DownloadIcon, ChartBarIcon } from "lucide-react"
import { toast } from "sonner"

const FLAG_CONFIG = [
    {
        key: "canAdd" as const,
        label: "Add Transactions",
        description: "Allow viewers to create new transactions",
        icon: PlusCircleIcon,
    },
    {
        key: "canEdit" as const,
        label: "Edit Transactions",
        description: "Allow viewers to modify existing transactions",
        icon: PencilIcon,
    },
    {
        key: "canDelete" as const,
        label: "Delete Transactions",
        description: "Allow viewers to remove transactions",
        icon: Trash2Icon,
    },
    {
        key: "canDownload" as const,
        label: "Download CSV",
        description: "Allow viewers to export transaction data",
        icon: DownloadIcon,
    },
    {
        key: "canViewInsights" as const,
        label: "View Insights",
        description: "Allow viewers to see financial analytics",
        icon: ChartBarIcon,
    },
]

function SettingsContent() {
    const role = useStore((s) => s.role)
    const featureFlags = useStore((s) => s.featureFlags)
    const setFeatureFlag = useStore((s) => s.setFeatureFlag)

    if (role !== "admin") {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <ShieldAlertIcon className="size-12 text-muted-foreground mb-4 opacity-40" />
                <h3 className="text-lg font-semibold">Admin Only</h3>
                <p className="text-muted-foreground text-sm mt-1">You need admin access to manage settings.</p>
            </div>
        )
    }

    const handleToggle = (key: keyof typeof featureFlags) => {
        const newVal = !featureFlags[key]
        setFeatureFlag(key, newVal)
        const flag = FLAG_CONFIG.find((f) => f.key === key)
        toast.info(`"${flag?.label}" ${newVal ? "enabled" : "disabled"} for viewers`)
    }

    return (
        <div className="flex flex-col gap-6 max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle>Viewer Permissions</CardTitle>
                    <CardDescription>
                        Control what actions viewers can perform. Changes take effect immediately and are broadcast as notifications.
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    {FLAG_CONFIG.map((flag, i) => {
                        const enabled = featureFlags[flag.key]
                        return (
                            <div key={flag.key}>
                                {i > 0 && <Separator />}
                                <div className="flex items-center justify-between px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg ${enabled ? "bg-primary/10" : "bg-muted"}`}>
                                            <flag.icon className={`size-4 ${enabled ? "text-primary" : "text-muted-foreground"}`} />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{flag.label}</p>
                                            <p className="text-xs text-muted-foreground">{flag.description}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleToggle(flag.key)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${enabled ? "bg-primary" : "bg-input"
                                            }`}
                                        role="switch"
                                        aria-checked={enabled}
                                    >
                                        <span
                                            className={`inline-block size-5 rounded-full bg-background shadow-sm transform transition-transform ${enabled ? "translate-x-5.5" : "translate-x-0.5"
                                                }`}
                                        />
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Current Role</CardTitle>
                    <CardDescription>Switch your active role via the sidebar user menu (bottom left).</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-primary/10">
                            <ShieldAlertIcon className="size-5 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium capitalize">{role}</p>
                            <p className="text-xs text-muted-foreground">
                                {role === "admin" ? "Full access to all features and settings" : "Access controlled by admin permissions"}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default function SettingsPage() {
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
                <SiteHeader title="Settings" />
                <div className="flex flex-1 flex-col">
                    <div className="flex flex-col gap-4 p-4 md:p-6">
                        <div>
                            <h2 className="text-xl font-semibold">Settings</h2>
                            <p className="text-sm text-muted-foreground">Manage viewer permissions and application preferences</p>
                        </div>
                        <SettingsContent />
                    </div>
                </div>
            </SidebarInset>
            <Toaster richColors />
        </SidebarProvider>
    )
}