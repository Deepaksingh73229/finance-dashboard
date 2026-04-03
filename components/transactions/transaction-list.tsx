"use client"

import { useStore, useFilteredTransactions } from "@/store/useStore"
import { formatCurrency, formatDate } from "@/utils/helpers"
import { CATEGORIES } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    PlusIcon,
    SearchIcon,
    PencilIcon,
    Trash2Icon,
    MoreHorizontalIcon,
    ArrowUpIcon,
    ArrowDownIcon,
    DownloadIcon,
    XIcon,
    FilterIcon,
} from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface TransactionListProps {
    limit?: number
    showAddButton?: boolean
    showViewAll?: boolean
}

export function TransactionList({ limit, showAddButton = false, showViewAll = false }: TransactionListProps) {
    const role = useStore((s) => s.role)
    const featureFlags = useStore((s) => s.featureFlags)
    const filters = useStore((s) => s.filters)
    const setFilter = useStore((s) => s.setFilter)
    const resetFilters = useStore((s) => s.resetFilters)
    const setAddModalOpen = useStore((s) => s.setAddModalOpen)
    const setEditingTransaction = useStore((s) => s.setEditingTransaction)
    const deleteTransaction = useStore((s) => s.deleteTransaction)
    const undoDelete = useStore((s) => s.undoDelete)
    const transactions = useStore((s) => s.transactions)

    const allFiltered = useFilteredTransactions()
    const displayed = limit ? allFiltered.slice(0, limit) : allFiltered

    const canAdd = role === "admin" || featureFlags.canAdd
    const canEdit = role === "admin" || featureFlags.canEdit
    const canDelete = role === "admin" || featureFlags.canDelete
    const canDownload = role === "admin" || featureFlags.canDownload

    const hasActiveFilters = filters.search || filters.category !== "all" || filters.type !== "all" || filters.dateRange !== "all"

    const handleDelete = (id: string, title: string) => {
        deleteTransaction(id)
        toast(`"${title}" deleted`, {
            action: {
                label: "Undo",
                onClick: undoDelete,
            },
            duration: 5000,
        })
    }

    const handleDownload = () => {
        const headers = ["Date", "Title", "Category", "Type", "Amount"]
        const rows = allFiltered.map((t) => [
            formatDate(t.date, "long"),
            t.title,
            t.category,
            t.type,
            t.amount,
        ])
        const csv = [headers, ...rows].map((r) => r.join(",")).join("\n")
        const blob = new Blob([csv], { type: "text/csv" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "transactions.csv"
        a.click()
        URL.revokeObjectURL(url)
        toast.success("CSV downloaded")
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <CardTitle>Transactions</CardTitle>
                        <CardDescription>
                            {allFiltered.length} of {transactions.length} transactions
                            {hasActiveFilters && " (filtered)"}
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        {canDownload && allFiltered.length > 0 && (
                            <Button variant="outline" size="sm" onClick={handleDownload}>
                                <DownloadIcon className="size-4" />
                                Export
                            </Button>
                        )}
                        {canAdd && showAddButton && (
                            <Button size="sm" onClick={() => setAddModalOpen(true)}>
                                <PlusIcon className="size-4" />
                                Add
                            </Button>
                        )}
                        {showViewAll && (
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/transactions">View All</Link>
                            </Button>
                        )}
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mt-2">
                    <div className="relative flex-1 min-w-[160px]">
                        <SearchIcon className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                        <Input
                            placeholder="Search..."
                            className="pl-8 h-9"
                            value={filters.search}
                            onChange={(e) => setFilter("search", e.target.value)}
                        />
                    </div>
                    <Select value={filters.type} onValueChange={(v) => setFilter("type", v)}>
                        <SelectTrigger className="h-9 w-[110px]">
                            <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Types</SelectItem>
                            <SelectItem value="income">Income</SelectItem>
                            <SelectItem value="expense">Expense</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={filters.category} onValueChange={(v) => setFilter("category", v)}>
                        <SelectTrigger className="h-9 w-[130px]">
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {CATEGORIES.map((c) => (
                                <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select value={filters.dateRange} onValueChange={(v) => setFilter("dateRange", v)}>
                        <SelectTrigger className="h-9 w-[110px]">
                            <SelectValue placeholder="Period" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Time</SelectItem>
                            <SelectItem value="week">This Week</SelectItem>
                            <SelectItem value="month">This Month</SelectItem>
                            <SelectItem value="year">This Year</SelectItem>
                        </SelectContent>
                    </Select>
                    {hasActiveFilters && (
                        <Button variant="ghost" size="sm" className="h-9" onClick={resetFilters}>
                            <XIcon className="size-4" />
                            Clear
                        </Button>
                    )}
                </div>
            </CardHeader>

            <CardContent className="p-0">
                {displayed.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <FilterIcon className="size-10 text-muted-foreground mb-3 opacity-50" />
                        <p className="text-muted-foreground text-sm">No transactions found</p>
                        {hasActiveFilters && (
                            <Button variant="link" size="sm" onClick={resetFilters} className="mt-1">
                                Clear filters
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="divide-y">
                        {displayed.map((tx) => (
                            <div
                                key={tx.id}
                                className="flex items-center gap-3 px-6 py-3.5 hover:bg-muted/40 transition-colors"
                            >
                                <div
                                    className="size-9 rounded-full flex items-center justify-center flex-shrink-0"
                                    style={{
                                        backgroundColor: tx.type === "income" ? "#dcfce7" : "#fee2e2",
                                    }}
                                >
                                    {tx.type === "income" ? (
                                        <ArrowUpIcon className="size-4 text-emerald-600" />
                                    ) : (
                                        <ArrowDownIcon className="size-4 text-red-500" />
                                    )}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm truncate">{tx.title}</p>
                                    <p className="text-xs text-muted-foreground">{tx.category} · {formatDate(tx.date)}</p>
                                </div>

                                <div className="text-right flex-shrink-0">
                                    <p className={`font-semibold text-sm tabular-nums ${tx.type === "income" ? "text-emerald-600" : "text-foreground"}`}>
                                        {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                                    </p>
                                    <Badge
                                        variant="outline"
                                        className={`text-xs ${tx.type === "income" ? "border-emerald-200 text-emerald-700 bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800" : "border-red-200 text-red-700 bg-red-50 dark:bg-red-950 dark:text-red-400 dark:border-red-800"}`}
                                    >
                                        {tx.type}
                                    </Badge>
                                </div>

                                {(canEdit || canDelete) && (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="size-8 flex-shrink-0">
                                                <MoreHorizontalIcon className="size-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            {canEdit && (
                                                <DropdownMenuItem onClick={() => setEditingTransaction(tx)}>
                                                    <PencilIcon className="size-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                            )}
                                            {canEdit && canDelete && <DropdownMenuSeparator />}
                                            {canDelete && (
                                                <DropdownMenuItem
                                                    className="text-destructive focus:text-destructive"
                                                    onClick={() => handleDelete(tx.id, tx.title)}
                                                >
                                                    <Trash2Icon className="size-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {limit && allFiltered.length > limit && (
                    <div className="px-6 py-3 border-t">
                        <Button variant="ghost" size="sm" asChild className="w-full">
                            <Link href="/transactions">View all {allFiltered.length} transactions →</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}