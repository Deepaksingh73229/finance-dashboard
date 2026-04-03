"use client"

import { useEffect, useRef } from "react"
import { useStore } from "@/store/useStore"
import { toast } from "sonner"

export function UndoToast() {
    const deletedTransaction = useStore((s) => s.deletedTransaction)
    const deletedAt = useStore((s) => s.deletedAt)
    const undoDelete = useStore((s) => s.undoDelete)
    const clearDeleted = useStore((s) => s.clearDeleted)
    const shownRef = useRef<string | null>(null)

    useEffect(() => {
        if (!deletedTransaction || !deletedAt) return
        if (shownRef.current === deletedTransaction.id) return
        shownRef.current = deletedTransaction.id

        toast(`"${deletedTransaction.title}" deleted`, {
            action: {
                label: "Undo",
                onClick: () => {
                    undoDelete()
                    shownRef.current = null
                },
            },
            onDismiss: clearDeleted,
            onAutoClose: clearDeleted,
            duration: 5000,
        })
    }, [deletedTransaction, deletedAt, undoDelete, clearDeleted])

    return null
}