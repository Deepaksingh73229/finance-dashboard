"use client"

import { motion, type Variants } from "framer-motion"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { useStore } from "@/store/useStore"
import { calcInsights, calcMonthlyData } from "@/utils/calculations"
import { formatCurrency } from "@/utils/helpers"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUpIcon, TrendingDownIcon, LockIcon, PieChartIcon, ActivityIcon } from "lucide-react"
import { BalanceTrendChart } from "@/components/charts/balance-trend-chart"
import { CategoryPieChart } from "@/components/charts/category-pie-chart"

// --- Animation Variants ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
}

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring", stiffness: 100, damping: 20 },
    },
}

function InsightsContent() {
    const transactions = useStore((s) => s.transactions)
    const role = useStore((s) => s.role)
    const featureFlags = useStore((s) => s.featureFlags)
    const canView = role === "admin" || featureFlags.canViewInsights

    if (!canView) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="flex flex-col items-center justify-center py-32 text-center"
            >
                <div className="relative mb-6">
                    <div className="absolute inset-0 animate-pulse rounded-full bg-primary/10 blur-xl" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-border/50 bg-background/80 shadow-xl backdrop-blur-sm">
                        <LockIcon className="size-8 text-muted-foreground/60" />
                    </div>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">Analytics Restricted</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    You need elevated privileges to view workspace financial insights and trends.
                </p>
            </motion.div>
        )
    }

    const insights = calcInsights(transactions)
    const monthly = calcMonthlyData(transactions) // If not used yet, keep for future expansion
    const savingsNum = parseFloat(insights.savingsRate)

    return (
        <motion.div
            className="flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Summary Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {/* Income Card */}
                <motion.div variants={itemVariants}>
                    <Card className="relative overflow-hidden border-border/40 bg-background/60 shadow-lg shadow-black/5 backdrop-blur-xl">
                        <div className="absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-emerald-500/5 blur-3xl" />
                        <CardHeader className="pb-2">
                            <CardDescription className="font-medium">This Month's Income</CardDescription>
                            <CardTitle className="font-mono text-3xl tracking-tight text-foreground">
                                {formatCurrency(insights.thisMonth.income)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-sm">
                                <div className={`flex size-6 items-center justify-center rounded-full ${insights.incomeChange >= 0 ? "bg-emerald-500/15" : "bg-red-500/15"}`}>
                                    {insights.incomeChange >= 0 ? (
                                        <TrendingUpIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                                    ) : (
                                        <TrendingDownIcon className="size-3.5 text-red-600 dark:text-red-400" />
                                    )}
                                </div>
                                <span className={`font-medium ${insights.incomeChange >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                                    {insights.incomeChange >= 0 ? "+" : ""}{insights.incomeChange}%
                                    <span className="text-muted-foreground font-normal ml-1">vs last month</span>
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Expenses Card */}
                <motion.div variants={itemVariants}>
                    <Card className="relative overflow-hidden border-border/40 bg-background/60 shadow-lg shadow-black/5 backdrop-blur-xl">
                        <div className="absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-red-500/5 blur-3xl" />
                        <CardHeader className="pb-2">
                            <CardDescription className="font-medium">This Month's Expenses</CardDescription>
                            <CardTitle className="font-mono text-3xl tracking-tight text-foreground">
                                {formatCurrency(insights.thisMonth.expenses)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2 text-sm">
                                <div className={`flex size-6 items-center justify-center rounded-full ${insights.expenseChange <= 0 ? "bg-emerald-500/15" : "bg-red-500/15"}`}>
                                    {insights.expenseChange <= 0 ? (
                                        <TrendingDownIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                                    ) : (
                                        <TrendingUpIcon className="size-3.5 text-red-600 dark:text-red-400" />
                                    )}
                                </div>
                                <span className={`font-medium ${insights.expenseChange <= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                                    {insights.expenseChange > 0 ? "+" : ""}{insights.expenseChange}%
                                    <span className="text-muted-foreground font-normal ml-1">vs last month</span>
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Savings Rate Card */}
                <motion.div variants={itemVariants}>
                    <Card className="relative overflow-hidden border-border/40 bg-primary/[0.02] shadow-lg shadow-black/5 backdrop-blur-xl">
                        <div className="absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-primary/10 blur-3xl" />
                        <CardHeader className="pb-2">
                            <CardDescription className="font-medium flex items-center gap-1.5">
                                <ActivityIcon className="size-4 text-primary" />
                                Savings Rate
                            </CardDescription>
                            <CardTitle className="font-mono text-3xl tracking-tight text-foreground">
                                {insights.savingsRate}%
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm">
                                {savingsNum >= 20 ? (
                                    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-1 font-medium text-emerald-600 dark:text-emerald-400">
                                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        On track (20% Target)
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/10 px-2 py-1 font-medium text-amber-600 dark:text-amber-400">
                                        <span className="size-1.5 rounded-full bg-amber-500" />
                                        Below 20% Target
                                    </span>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Charts Row */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                <div className="min-w-0 xl:col-span-2">
                    <BalanceTrendChart />
                </div>
                <div className="min-w-0">
                    <CategoryPieChart />
                </div>
            </motion.div>

            {/* Bottom Data Row */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {/* Top Categories Card */}
                <Card className="border-border/40 shadow-md shadow-black/5">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <PieChartIcon className="size-5 text-muted-foreground" />
                            Top Expense Categories
                        </CardTitle>
                        <CardDescription>Your primary spending areas this period.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-5">
                            {insights.topCategories.map((cat: any, i: number) => (
                                <div key={cat.name} className="flex items-center gap-4 group">
                                    <span className="font-mono text-xs font-medium text-muted-foreground w-4 text-right">0{i + 1}</span>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1.5">
                                            <span className="text-sm font-medium text-foreground">{cat.name}</span>
                                            <span className="font-mono text-sm tracking-tight text-foreground">{formatCurrency(cat.value)}</span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-muted/50 overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${cat.percentage}%` }}
                                                transition={{ duration: 1, type: "spring", bounce: 0 }}
                                                className="h-full rounded-full shadow-sm"
                                                style={{ backgroundColor: cat.color }}
                                            />
                                        </div>
                                    </div>
                                    <span className="font-mono text-xs font-medium text-muted-foreground w-12 text-right">
                                        {cat.percentage}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Monthly Comparison Card */}
                <Card className="border-border/40 shadow-md shadow-black/5">
                    <CardHeader>
                        <CardTitle className="text-lg">Period Comparison</CardTitle>
                        <CardDescription>Current month versus previous month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-1">
                            {[
                                {
                                    label: "Gross Income",
                                    this: insights.thisMonth.income,
                                    last: insights.lastMonth.income,
                                    change: insights.incomeChange,
                                    positive: true,
                                },
                                {
                                    label: "Total Expenses",
                                    this: insights.thisMonth.expenses,
                                    last: insights.lastMonth.expenses,
                                    change: insights.expenseChange,
                                    positive: false,
                                },
                                {
                                    label: "Net Balance",
                                    this: insights.thisMonth.balance,
                                    last: insights.lastMonth.balance,
                                    change: insights.lastMonth.balance !== 0
                                        ? (((insights.thisMonth.balance - insights.lastMonth.balance) / Math.abs(insights.lastMonth.balance)) * 100).toFixed(1)
                                        : 0,
                                    positive: true,
                                },
                            ].map((row, index) => (
                                <div key={row.label} className={`flex items-center justify-between rounded-lg p-3 transition-colors hover:bg-muted/30 ${index !== 2 ? "border-b border-border/30" : ""}`}>
                                    <div>
                                        <p className="text-sm font-medium text-foreground">{row.label}</p>
                                        <p className="text-xs text-muted-foreground mt-0.5">Prev: <span className="font-mono">{formatCurrency(row.last)}</span></p>
                                    </div>
                                    <div className="text-right flex flex-col items-end gap-1">
                                        <p className="font-mono font-semibold tracking-tight text-foreground">{formatCurrency(row.this)}</p>
                                        <Badge
                                            variant="outline"
                                            className={`h-5 rounded-md px-1.5 font-mono text-[10px] uppercase tracking-wider ${(row.positive ? Number(row.change) >= 0 : Number(row.change) <= 0)
                                                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                                    : "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400"
                                                }`}
                                        >
                                            {Number(row.change) >= 0 ? "+" : ""}{row.change}%
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

            </motion.div>
        </motion.div>
    )
}

export default function InsightsPage() {
    return (
        <SidebarProvider
            style={{
                "--sidebar-width": "calc(var(--spacing) * 72)",
                "--header-height": "calc(var(--spacing) * 12)",
            } as React.CSSProperties}
        >
            <AppSidebar variant="inset" />
            <SidebarInset className="bg-linear-to-br from-background via-background to-muted/20">
                <SiteHeader title="Insights" />
                <div className="flex flex-1 flex-col relative z-10">
                    <div className="flex flex-col gap-6 p-4 md:p-8">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <h2 className="text-2xl font-bold tracking-tight text-foreground">Analytics & Trends</h2>
                            <p className="text-sm text-muted-foreground mt-1">Deep dive into your spending velocity and savings health.</p>
                        </motion.div>
                        <InsightsContent />
                    </div>
                </div>
            </SidebarInset>
            <Toaster richColors />
        </SidebarProvider>
    )
}