"use client"

import { useEffect, useState } from "react"
import { useStore } from "@/store/useStore"
import { CATEGORIES } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

// Simple modal using a div overlay since @radix-ui/react-dialog may have issues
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
        if (!form.title.trim()) errs.title = "Title is required"
        if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
            errs.amount = "Enter a valid amount"
        if (!form.date) errs.date = "Date is required"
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
            toast.success("Transaction updated")
        } else {
            addTransaction(payload)
            toast.success("Transaction added")
        }
        close()
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} />
            <div className="relative z-10 bg-card border rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
                <h2 className="text-lg font-semibold mb-4">
                    {isEditing ? "Edit Transaction" : "Add Transaction"}
                </h2>

                <div className="space-y-4">
                    <div>
                        <Label>Title</Label>
                        <Input
                            className="mt-1"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            placeholder="e.g. Monthly Salary"
                        />
                        {errors.title && <p className="text-destructive text-xs mt-1">{errors.title}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <Label>Amount (₹)</Label>
                            <Input
                                className="mt-1"
                                type="number"
                                min="1"
                                value={form.amount}
                                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                placeholder="0"
                            />
                            {errors.amount && <p className="text-destructive text-xs mt-1">{errors.amount}</p>}
                        </div>
                        <div>
                            <Label>Type</Label>
                            <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as "income" | "expense" })}>
                                <SelectTrigger className="mt-1">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="income">Income</SelectItem>
                                    <SelectItem value="expense">Expense</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div>
                        <Label>Category</Label>
                        <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                            <SelectTrigger className="mt-1">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CATEGORIES.map((c) => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label>Date</Label>
                        <Input
                            className="mt-1"
                            type="date"
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                        />
                        {errors.date && <p className="text-destructive text-xs mt-1">{errors.date}</p>}
                    </div>
                </div>

                <div className="flex gap-2 justify-end mt-6">
                    <Button variant="outline" onClick={close}>Cancel</Button>
                    <Button onClick={handleSubmit}>
                        {isEditing ? "Save Changes" : "Add Transaction"}
                    </Button>
                </div>
            </div>
        </div>
    )
}