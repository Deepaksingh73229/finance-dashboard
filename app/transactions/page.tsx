"use client"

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

function AddButton() {
    const role = useStore((s) => s.role)
    const featureFlags = useStore((s) => s.featureFlags)
    const setAddModalOpen = useStore((s) => s.setAddModalOpen)
    const canAdd = role === "admin" || featureFlags.canAdd
    if (!canAdd) return null
    return (
        <Button size="sm" onClick={() => setAddModalOpen(true)}>
            <PlusIcon className="size-4" />
            Add Transaction
        </Button>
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
            <SidebarInset>
                <SiteHeader title="Transactions" />
                <div className="flex flex-1 flex-col">
                    <div className="flex flex-col gap-4 p-4 md:p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">All Transactions</h2>
                                <p className="text-sm text-muted-foreground">View, search and manage your transactions</p>
                            </div>
                            <AddButton />
                        </div>
                        <TransactionList />
                    </div>
                </div>
            </SidebarInset>
            <TransactionModal />
            <UndoToast />
            <Toaster richColors />
        </SidebarProvider>
    )
}