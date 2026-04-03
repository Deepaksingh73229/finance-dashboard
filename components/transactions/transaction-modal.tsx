"use client"

import { useEffect, useState } from "react"
import { useStore } from "@/store/useStore"
import { CATEGORIES } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion, AnimatePresence } from "framer-motion"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { XIcon } from "lucide-react"
import { toast } from "sonner"

export function TransactionModal() {
    const isAddModalOpen = useStore((s) => s.isAddModalOpen)
    const editingTransaction = useStore((s) => s.editingTransaction)
    const setAddModalOpen = useStore((s) => s.setAddModalOpen)
    const setEditingTransaction = useStore((s) => s.setEditingTransaction)
    const addTransaction = useStore((s) => s.addTransaction)
    const editTransaction = useStore((s) => s.editTransaction)

    const isOpen = isAddModalOpen || !!editingTransaction
    const isEditing = !!editingTransaction

    const [form, setForm] = useState({
        title: "",
        amount: "",
        category: "Food & Dining",
        type: "expense" as "income" | "expense",
        date: new Date().toISOString().split("T")[0],
    })
    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        if (editingTransaction) {
            setForm({
                title: editingTransaction.title,
                amount: String(editingTransaction.amount),
                category: editingTransaction.category,
                type: editingTransaction.type,
                date: editingTransaction.date?.split("T")[0] || new Date().toISOString().split("T")[0],
            })
        } else {
            setForm({
                title: "",
                amount: "",
                category: "Food & Dining",
                type: "expense",
                date: new Date().toISOString().split("T")[0],
            })
        }
        setErrors({})
    }, [editingTransaction, isAddModalOpen])

    const close = () => {
        setAddModalOpen(false)
        setEditingTransaction(null)
        setErrors({})
    }

    const validate = () => {
        const errs: Record<string, string> = {}
        if (!form.title.trim()) errs.title = "Required"
        if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
            errs.amount = "Invalid amount"
        if (!form.date) errs.date = "Required"
        return errs
    }

    const handleSubmit = () => {
        const errs = validate()
        if (Object.keys(errs).length > 0) {
            setErrors(errs)
            return
        }
        const payload = {
            title: form.title.trim(),
            amount: Number(form.amount),
            category: form.category,
            type: form.type,
            date: new Date(form.date).toISOString(),
        }
        if (isEditing && editingTransaction) {
            editTransaction(editingTransaction.id, payload)
            // Minimalist toast matching the pro theme
        } else {
            addTransaction(payload)
        }
        close()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* Crisp Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                        onClick={close}
                    />

                    {/* Brutalist Modal Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, y: 10 }}
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        className="relative z-10 w-full max-w-[420px] mx-4 overflow-hidden rounded-lg border border-border bg-background shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-border bg-muted/20 px-5 py-3">
                            <h2 className="text-sm font-semibold tracking-tight text-foreground">
                                {isEditing ? "Edit Record" : "New Record"}
                            </h2>
                            <Button variant="ghost" size="icon" className="size-6 rounded-sm text-muted-foreground hover:text-foreground" onClick={close}>
                                <XIcon className="size-3.5" />
                            </Button>
                        </div>

                        {/* Body */}
                        <div className="p-5 space-y-5">

                            {/* Type Toggle (Segmented Control replacement for Select) */}
                            <div className="flex rounded-md bg-muted/40 p-1 border border-border/50">
                                <button
                                    className={`flex-1 rounded-sm py-1.5 text-xs font-medium transition-colors ${form.type === "expense"
                                            ? "bg-background text-foreground shadow-sm border border-border/50"
                                            : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    onClick={() => setForm({ ...form, type: "expense" })}
                                >
                                    Expense
                                </button>
                                <button
                                    className={`flex-1 rounded-sm py-1.5 text-xs font-medium transition-colors ${form.type === "income"
                                            ? "bg-background text-foreground shadow-sm border border-border/50"
                                            : "text-muted-foreground hover:text-foreground"
                                        }`}
                                    onClick={() => setForm({ ...form, type: "income" })}
                                >
                                    Income
                                </button>
                            </div>

                            {/* Title & Amount Grid */}
                            <div className="grid grid-cols-[1fr_120px] gap-4">
                                <div className="space-y-1.5">
                                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Description</Label>
                                    <Input
                                        className={`h-8 rounded-md bg-transparent text-sm focus-visible:ring-1 focus-visible:ring-ring ${errors.title ? "border-destructive" : ""}`}
                                        value={form.title}
                                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                                        placeholder="Merchant or note"
                                        autoFocus
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Amount</Label>
                                    <div className="relative">
                                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-mono">₹</span>
                                        <Input
                                            className={`h-8 rounded-md bg-transparent pl-6 font-mono text-sm focus-visible:ring-1 focus-visible:ring-ring ${errors.amount ? "border-destructive text-destructive" : ""}`}
                                            type="number"
                                            min="1"
                                            step="0.01"
                                            value={form.amount}
                                            onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Category & Date Grid */}
                            <div className="grid grid-cols-[1fr_130px] gap-4">
                                <div className="space-y-1.5">
                                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Category</Label>
                                    <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                                        <SelectTrigger className="h-8 rounded-md bg-transparent text-sm focus:ring-1 focus:ring-ring">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-md">
                                            {CATEGORIES.map((c) => (
                                                <SelectItem key={c} value={c} className="text-sm">{c}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Date</Label>
                                    <Input
                                        className={`h-8 rounded-md bg-transparent text-sm font-mono focus-visible:ring-1 focus-visible:ring-ring ${errors.date ? "border-destructive" : ""}`}
                                        type="date"
                                        value={form.date}
                                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-end gap-2 border-t border-border bg-muted/20 px-5 py-3">
                            <Button variant="ghost" size="sm" onClick={close} className="h-8 rounded-md text-xs font-medium">
                                Cancel
                            </Button>
                            <Button size="sm" onClick={handleSubmit} className="h-8 rounded-md text-xs font-medium px-4">
                                {isEditing ? "Save" : "Add"}
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}