"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { useStore } from "@/store/useStore"
import { calcInsights, calcMonthlyData } from "@/utils/calculations"
import { formatCurrency } from "@/utils/helpers"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUpIcon, TrendingDownIcon } from "lucide-react"
import { BalanceTrendChart } from "@/components/charts/balance-trend-chart"
import { CategoryPieChart } from "@/components/charts/category-pie-chart"

function InsightsContent() {
    const transactions = useStore((s) => s.transactions)
    const role = useStore((s) => s.role)
    const featureFlags = useStore((s) => s.featureFlags)
    const canView = role === "admin" || featureFlags.canViewInsights

    if (!canView) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <TrendingUpIcon className="size-12 text-muted-foreground mb-4 opacity-40" />
                <h3 className="text-lg font-semibold">Insights Restricted</h3>
                <p className="text-muted-foreground text-sm mt-1">You don't have access to view insights.</p>
            </div>
        )
    }

    const insights = calcInsights(transactions)
    const monthly = calcMonthlyData(transactions)

    const savingsNum = parseFloat(insights.savingsRate)

    return (
        <div className="flex flex-col gap-6">
            {/* Summary Row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>This Month Income</CardDescription>
                        <CardTitle className="text-2xl">{formatCurrency(insights.thisMonth.income)}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-1.5 text-sm">
                            {insights.incomeChange >= 0 ? (
                                <TrendingUpIcon className="size-4 text-emerald-500" />
                            ) : (
                                <TrendingDownIcon className="size-4 text-red-500" />
                            )}
                            <span className={insights.incomeChange >= 0 ? "text-emerald-600" : "text-red-600"}>
                                {insights.incomeChange >= 0 ? "+" : ""}{insights.incomeChange}% vs last month
                            </span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>This Month Expenses</CardDescription>
                        <CardTitle className="text-2xl">{formatCurrency(insights.thisMonth.expenses)}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-1.5 text-sm">
                            {insights.expenseChange <= 0 ? (
                                <TrendingDownIcon className="size-4 text-emerald-500" />
                            ) : (
                                <TrendingUpIcon className="size-4 text-red-500" />
                            )}
                            <span className={insights.expenseChange <= 0 ? "text-emerald-600" : "text-red-600"}>
                                {insights.expenseChange > 0 ? "+" : ""}{insights.expenseChange}% vs last month
                            </span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Savings Rate</CardDescription>
                        <CardTitle className="text-2xl">{insights.savingsRate}%</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm text-muted-foreground">
                            {savingsNum >= 20 ? (
                                <span className="text-emerald-600 font-medium">✓ On track — target is 20%</span>
                            ) : (
                                <span className="text-amber-600 font-medium">⚠ Below target of 20%</span>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                <div className="xl:col-span-2">
                    <BalanceTrendChart />
                </div>
                <div>
                    <CategoryPieChart />
                </div>
            </div>

            {/* Top Categories + Monthly Comparison */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Top Expense Categories</CardTitle>
                        <CardDescription>Your biggest spending areas</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {insights.topCategories.map((cat: any, i: number) => (
                                <div key={cat.name} className="flex items-center gap-3">
                                    <span className="text-sm text-muted-foreground w-4">{i + 1}</span>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-sm font-medium">{cat.name}</span>
                                            <span className="text-sm tabular-nums">{formatCurrency(cat.value)}</span>
                                        </div>
                                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                                            <div
                                                className="h-full rounded-full"
                                                style={{
                                                    width: `${cat.percentage}%`,
                                                    backgroundColor: cat.color,
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <span className="text-xs text-muted-foreground w-10 text-right">{cat.percentage}%</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Comparison</CardTitle>
                        <CardDescription>This month vs last month</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                {
                                    label: "Income",
                                    this: insights.thisMonth.income,
                                    last: insights.lastMonth.income,
                                    change: insights.incomeChange,
                                    positive: true,
                                },
                                {
                                    label: "Expenses",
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
                            ].map((row) => (
                                <div key={row.label} className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-sm text-muted-foreground">{row.label}</p>
                                        <p className="font-semibold tabular-nums">{formatCurrency(row.this)}</p>
                                        <p className="text-xs text-muted-foreground">Last: {formatCurrency(row.last)}</p>
                                    </div>
                                    <Badge
                                        variant="outline"
                                        className={
                                            (row.positive ? Number(row.change) >= 0 : Number(row.change) <= 0)
                                                ? "text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950"
                                                : "text-red-600 border-red-200 bg-red-50 dark:bg-red-950"
                                        }
                                    >
                                        {Number(row.change) >= 0 ? "+" : ""}{row.change}%
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default function InsightsPage() {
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
                <SiteHeader title="Insights" />
                <div className="flex flex-1 flex-col">
                    <div className="flex flex-col gap-4 p-4 md:p-6">
                        <div>
                            <h2 className="text-xl font-semibold">Financial Insights</h2>
                            <p className="text-sm text-muted-foreground">Deep dive into your spending and saving patterns</p>
                        </div>
                        <InsightsContent />
                    </div>
                </div>
            </SidebarInset>
            <Toaster richColors />
        </SidebarProvider>
    )
}