"use client"

import { useStore, useFilteredTransactions } from "@/store/useStore"
import { formatCurrency, formatDate } from "@/utils/helpers"
import { CATEGORIES } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion"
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
  ArrowRightIcon,
} from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

interface TransactionListProps {
  limit?: number
  showAddButton?: boolean
  showViewAll?: boolean
}

type TransactionItem = {
  id: string
  date: string | number | Date
  title: string
  category: string
  type: "income" | "expense"
  amount: number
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

  const allFiltered = useFilteredTransactions() as TransactionItem[]
  const displayed = limit ? allFiltered.slice(0, limit) : allFiltered

  const canAdd = role === "admin" || featureFlags.canAdd
  const canEdit = role === "admin" || featureFlags.canEdit
  const canDelete = role === "admin" || featureFlags.canDelete
  const canDownload = role === "admin" || featureFlags.canDownload

  const hasActiveFilters = filters.search || filters.category !== "all" || filters.type !== "all" || filters.dateRange !== "all"

  const handleDelete = (id: string, title: string) => {
    deleteTransaction(id)
    toast.success(`Transaction Deleted`, {
      description: `"${title}" has been removed.`,
      action: { label: "Undo", onClick: undoDelete },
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
    toast.success("Export Complete", { description: "Your CSV file has been downloaded." })
  }

  return (
    <Card className="relative overflow-hidden border-border/40 bg-background/60 shadow-xl shadow-black/5 backdrop-blur-xl">
      {/* Ambient background glow */}
      <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />
      
      <CardHeader className="relative z-10 border-b border-border/40 bg-muted/10 pb-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-xl tracking-tight text-foreground">Ledger</CardTitle>
            <CardDescription className="mt-1 flex items-center gap-2">
              Showing {displayed.length} of {transactions.length} records
              {hasActiveFilters && (
                <span className="inline-flex items-center rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                  Filtered
                </span>
              )}
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            {canDownload && allFiltered.length > 0 && (
              <Button variant="outline" size="sm" onClick={handleDownload} className="h-9 shadow-sm hover:bg-primary/5 hover:text-primary transition-colors">
                <DownloadIcon className="mr-2 size-3.5" />
                Export
              </Button>
            )}
            {canAdd && showAddButton && (
              <Button size="sm" onClick={() => setAddModalOpen(true)} className="h-9 shadow-md shadow-primary/20 hover:shadow-primary/30 transition-all">
                <PlusIcon className="mr-1.5 size-4" />
                New Entry
              </Button>
            )}
            {showViewAll && (
              <Button variant="ghost" size="sm" asChild className="h-9 text-muted-foreground hover:text-foreground">
                <Link href="/transactions">
                  View All <ArrowRightIcon className="ml-1.5 size-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Upgraded Control Panel Filters */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              className="h-9 w-full rounded-lg border-border/50 bg-background/50 pl-9 shadow-inner transition-colors focus-visible:bg-background"
              value={filters.search}
              onChange={(e) => setFilter("search", e.target.value)}
            />
          </div>
          <Select value={filters.type} onValueChange={(v) => setFilter("type", v)}>
            <SelectTrigger className="h-9 w-[120px] rounded-lg border-border/50 bg-background/50 shadow-inner">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent className="rounded-xl shadow-xl backdrop-blur-md">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expenses</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filters.category} onValueChange={(v) => setFilter("category", v)}>
            <SelectTrigger className="h-9 w-[140px] rounded-lg border-border/50 bg-background/50 shadow-inner">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className="rounded-xl shadow-xl backdrop-blur-md">
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filters.dateRange} onValueChange={(v) => setFilter("dateRange", v)}>
            <SelectTrigger className="h-9 w-[120px] rounded-lg border-border/50 bg-background/50 shadow-inner">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent className="rounded-xl shadow-xl backdrop-blur-md">
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          
          <AnimatePresence>
            {hasActiveFilters && (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg" onClick={resetFilters}>
                  <XIcon className="size-4" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardHeader>

      <CardContent className="p-0 relative z-10">
        
        {/* Strict Table Header - This fixes alignment issues */}
        <div className="hidden sm:flex items-center gap-4 px-6 py-2.5 border-b border-border/40 bg-muted/20 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <div className="w-10"></div> {/* Icon Spacer */}
          <div className="flex-1">Description & Date</div>
          <div className="w-[140px]">Category</div>
          <div className="w-[100px] text-right">Amount</div>
          <div className="w-8"></div> {/* Actions Spacer */}
        </div>

        <AnimatePresence mode="popLayout">
          {displayed.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-muted/30 border border-border/50">
                <FilterIcon className="size-8 text-muted-foreground/50" />
              </div>
              <p className="text-sm font-medium text-foreground">No records found</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-[250px]">
                Try adjusting your filters or search terms to find what you're looking for.
              </p>
            </motion.div>
          ) : (
            <motion.div layout className="divide-y divide-border/30">
              <AnimatePresence mode="popLayout">
                {displayed.map((tx) => (
                  <motion.div
                    layout
                    key={tx.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="group flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-muted/40"
                  >
                    {/* 1. Icon (Fixed Width) */}
                    <div
                      className={`flex size-10 flex-shrink-0 items-center justify-center rounded-xl shadow-inner ${
                        tx.type === "income" ? "bg-emerald-500/15" : "bg-red-500/15"
                      }`}
                    >
                      {tx.type === "income" ? (
                        <ArrowUpIcon className="size-4.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <ArrowDownIcon className="size-4.5 text-red-600 dark:text-red-400" />
                      )}
                    </div>

                    {/* 2. Main Details (Fluid Width) */}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold tracking-tight text-sm text-foreground truncate">{tx.title}</p>
                      <p className="font-mono text-[11px] text-muted-foreground tracking-widest uppercase mt-0.5">
                        {formatDate(tx.date, "short")}
                        {/* Mobile category fallback since standard column is hidden */}
                        <span className="sm:hidden ml-2 inline-flex items-center rounded-sm bg-muted/60 px-1.5 py-0.5 lowercase tracking-normal">
                          {tx.category}
                        </span>
                      </p>
                    </div>

                    {/* 3. Category (Fixed Width, hidden on mobile for cleaner look) */}
                    <div className="hidden sm:block w-[140px] flex-shrink-0">
                      <span className="inline-flex items-center rounded-md border border-border/50 bg-background/50 px-2 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                        {tx.category}
                      </span>
                    </div>

                    {/* 4. Amount (Fixed Width, strict alignment) */}
                    <div className="w-[100px] text-right flex-shrink-0">
                      <p className={`font-mono font-bold text-[15px] tracking-tight ${tx.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}`}>
                        {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                      </p>
                    </div>

                    {/* 5. Actions (Fixed Width) */}
                    <div className="w-8 flex-shrink-0 text-right">
                      {(canEdit || canDelete) && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="size-8 opacity-0 transition-opacity group-hover:opacity-100 data-[state=open]:opacity-100 hover:bg-background shadow-sm">
                              <MoreHorizontalIcon className="size-4 text-muted-foreground" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40 rounded-xl border-border/50 bg-background/80 shadow-xl backdrop-blur-xl">
                            {canEdit && (
                              <DropdownMenuItem onClick={() => setEditingTransaction(tx)} className="cursor-pointer transition-colors focus:bg-primary/10 focus:text-primary">
                                <PencilIcon className="mr-2 size-4" />
                                Edit Entry
                              </DropdownMenuItem>
                            )}
                            {canEdit && canDelete && <DropdownMenuSeparator className="opacity-50" />}
                            {canDelete && (
                              <DropdownMenuItem
                                className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive transition-colors"
                                onClick={() => handleDelete(tx.id, tx.title)}
                              >
                                <Trash2Icon className="mr-2 size-4" />
                                Delete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        {limit && allFiltered.length > limit && (
          <div className="border-t border-border/40 bg-muted/10 px-6 py-3">
            <Button variant="ghost" size="sm" asChild className="w-full font-medium text-muted-foreground hover:text-foreground">
              <Link href="/transactions">
                View remaining {allFiltered.length - limit} transactions
              </Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}