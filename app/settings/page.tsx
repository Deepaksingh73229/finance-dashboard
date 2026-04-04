"use client"

import { motion, AnimatePresence, type Variants } from "framer-motion"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { useStore } from "@/store/useStore"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShieldAlertIcon, PlusCircleIcon, PencilIcon, Trash2Icon, DownloadIcon, ChartBarIcon, LockIcon } from "lucide-react"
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

// --- Animation Variants ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
}

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0, filter: "blur(4px)" },
    visible: {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        transition: { type: "spring", stiffness: 100, damping: 20 },
    },
}

function SettingsContent() {
    const role = useStore((s) => s.role)
    const featureFlags = useStore((s) => s.featureFlags)
    const setFeatureFlag = useStore((s) => s.setFeatureFlag)

    if (role !== "admin") {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="flex flex-col items-center justify-center py-32 text-center"
            >
                <div className="relative mb-6">
                    <div className="absolute inset-0 animate-pulse rounded-full bg-muted blur-xl" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-border/50 bg-background shadow-xl">
                        <LockIcon className="size-8 text-muted-foreground/60" />
                    </div>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">Admin Access Required</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    You need elevated privileges to modify workspace settings and viewer permissions.
                </p>
            </motion.div>
        )
    }

    const handleToggle = (key: keyof typeof featureFlags) => {
        const newVal = !featureFlags[key]
        setFeatureFlag(key, newVal)
        const flag = FLAG_CONFIG.find((f) => f.key === key)
        toast.success(`Permission Updated`, {
            description: `"${flag?.label}" is now ${newVal ? "enabled" : "disabled"} for viewers.`,
        })
    }

    return (
        <motion.div
            className="flex max-w-2xl flex-col gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemVariants}>
                <Card className="overflow-hidden border-border/40 shadow-lg shadow-black/5 backdrop-blur-sm">
                    <CardHeader className="bg-muted/20 pb-4">
                        <CardTitle className="text-lg">Viewer Permissions</CardTitle>
                        <CardDescription>
                            Control what actions viewers can perform. Changes take effect immediately and sync across the workspace.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        {FLAG_CONFIG.map((flag, i) => {
                            const enabled = featureFlags[flag.key]
                            return (
                                <motion.div
                                    key={flag.key}
                                    initial={false}
                                    animate={{ backgroundColor: enabled ? "rgba(var(--primary), 0.02)" : "transparent" }}
                                    className="transition-colors duration-300"
                                >
                                    {i > 0 && <Separator className="opacity-50" />}
                                    <div className="flex items-center justify-between px-6 py-5 group">
                                        <div className="flex items-center gap-4">
                                            {/* Animated Icon Box */}
                                            <motion.div
                                                initial={false}
                                                animate={{
                                                    backgroundColor: enabled ? "rgba(var(--primary), 0.15)" : "var(--muted)",
                                                    scale: enabled ? 1 : 0.95
                                                }}
                                                className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300"
                                            >
                                                <flag.icon className={`size-4.5 transition-colors duration-300 ${enabled ? "text-primary" : "text-muted-foreground group-hover:text-foreground/80"}`} />
                                            </motion.div>
                                            <div>
                                                <p className={`font-medium text-sm transition-colors duration-300 ${enabled ? "text-foreground" : "text-foreground/80"}`}>
                                                    {flag.label}
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{flag.description}</p>
                                            </div>
                                        </div>

                                        {/* Luxury Spring Toggle */}
                                        <button
                                            onClick={() => handleToggle(flag.key)}
                                            className={`relative flex h-6 w-11 items-center rounded-full p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${enabled ? "bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/40"
                                                }`}
                                            role="switch"
                                            aria-checked={enabled}
                                        >
                                            <motion.div
                                                className="h-4 w-4 rounded-full bg-background shadow-sm"
                                                layout // This enables the physics-based spring animation
                                                initial={false}
                                                animate={{
                                                    x: enabled ? 20 : 0, // 20px (w-11 = 44px, p-1 = 4px padding total. 44 - 4 - 16(w-4) = 24. 20 is a safe slide)
                                                }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 500,
                                                    damping: 30,
                                                }}
                                            />
                                        </button>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className="border-border/40 shadow-md shadow-black/5">
                    <CardHeader>
                        <CardTitle className="text-lg">Current Active Role</CardTitle>
                        <CardDescription>Switch your active role via the sidebar user menu to test permissions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4 rounded-xl border border-primary/10 bg-primary/5 p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 shadow-inner">
                                <ShieldAlertIcon className="size-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-semibold capitalize text-primary">{role}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    {role === "admin" ? "Full access to all features and workspace settings." : "Read-only access controlled by admin permissions."}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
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
            <SidebarInset className="bg-linear-to-b from-background to-muted/20">
                <SiteHeader title="Settings" />
                <div className="flex flex-1 flex-col">
                    <div className="flex flex-col gap-6 p-4 md:p-8 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <h2 className="text-2xl font-bold tracking-tight">Workspace Settings</h2>
                            <p className="text-sm text-muted-foreground mt-1">Manage viewer permissions and application preferences.</p>
                        </motion.div>
                        <SettingsContent />
                    </div>
                </div>
            </SidebarInset>
            <Toaster richColors />
        </SidebarProvider>
    )
}