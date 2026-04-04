"use client"

import { motion, type Variants } from "framer-motion"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { TransactionList } from "@/components/transactions/transaction-list"
import { TransactionModal } from "@/components/transactions/transaction-modal"
import { UndoToast } from "@/components/shared/undo-toast"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { Button } from "@/components/ui/button"
import { useStore } from "@/store/useStore"
import { PlusIcon } from "lucide-react"

// --- Animation Variants ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
}

const itemVariants: Variants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 120, damping: 20 },
    },
}

function AddButton() {
    const role = useStore((s) => s.role)
    const featureFlags = useStore((s) => s.featureFlags)
    const setAddModalOpen = useStore((s) => s.setAddModalOpen)

    const canAdd = role === "admin" || featureFlags.canAdd
    if (!canAdd) return null

    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
        >
            <Button
                size="sm"
                onClick={() => setAddModalOpen(true)}
                className="h-10 gap-2 rounded-full bg-primary px-5 shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-primary/35"
            >
                <div className="flex items-center justify-center rounded-full bg-background/20 p-0.5">
                    <PlusIcon className="size-3.5 text-primary-foreground" />
                </div>
                <span className="font-semibold tracking-tight">New Transaction</span>
            </Button>
        </motion.div>
    )
}

export default function TransactionsPage() {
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

            {/* Premium canvas background matching the rest of the app */}
            <SidebarInset className="bg-linear-to-br from-background via-background to-muted/20">
                <SiteHeader title="Transactions" />

                <div className="flex flex-1 flex-col">
                    <motion.div
                        className="flex flex-col gap-6 p-4 md:p-8 relative z-10"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <div className="flex items-end justify-between border-b border-border/40 pb-4">
                            <motion.div variants={itemVariants}>
                                <h2 className="text-2xl font-bold tracking-tight text-foreground">Ledger</h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    View, search, and manage your complete transaction history.
                                </p>
                            </motion.div>

                            <AddButton />
                        </div>

                        {/* We wrap the list in a motion.div to ensure it staggers in after the header */}
                        <motion.div variants={itemVariants} className="w-full">
                            <TransactionList />
                        </motion.div>
                    </motion.div>
                </div>
            </SidebarInset>

            <TransactionModal />
            <UndoToast />
            <Toaster richColors />
        </SidebarProvider>
    )
}