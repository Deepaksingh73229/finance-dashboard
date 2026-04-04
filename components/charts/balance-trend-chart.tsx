"use client"

import { useTheme } from "next-themes"
import { useStore } from "@/store/useStore"
import { calcMonthlyData } from "@/utils/calculations"
import { formatCurrency } from "@/utils/helpers"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ActivityIcon } from "lucide-react"

export function BalanceTrendChart() {
    const transactions = useStore((s) => s.transactions)
    const data = calcMonthlyData(transactions)
    const { theme } = useTheme()

    // Use dynamic colors based on theme, falling back to safe hex codes if theme is unresolved
    const isDark = theme === "dark"
    const incomeColor = isDark ? "#34d399" : "#059669" // Emerald
    const expenseColor = isDark ? "#f87171" : "#dc2626" // Red

    // Upgraded Glass Tooltip
    const CustomTooltip = ({ active, payload, label }: any) => {
        if (!active || !payload?.length) return null
        return (
            <div className="min-w-40 rounded-xl border border-border/50 bg-background/80 p-4 shadow-xl shadow-black/10 backdrop-blur-xl">
                <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
                <div className="space-y-2.5">
                    {payload.map((entry: any) => (
                        <div key={entry.dataKey} className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2">
                                <div
                                    className="size-2 rounded-full shadow-sm"
                                    style={{ backgroundColor: entry.color, boxShadow: `0 0 8px ${entry.color}` }}
                                />
                                <span className="text-sm font-medium text-foreground">{entry.name}</span>
                            </div>
                            <span className="font-mono text-sm font-semibold tracking-tight text-foreground">
                                {formatCurrency(entry.value)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <Card className="border-border/40 bg-background/60 backdrop-blur-xl shadow-lg shadow-black/5 h-full flex flex-col">
            <CardHeader className="pb-6">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <ActivityIcon className="size-5 text-primary" />
                            Cash Flow Trend
                        </CardTitle>
                        <CardDescription className="mt-1">Income vs Expenses velocity over the last 6 months.</CardDescription>
                    </div>
                    {/* Subtle Legend Replacement */}
                    <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                            <div className="size-2 rounded-full" style={{ backgroundColor: incomeColor }} />
                            Income
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="size-2 rounded-full" style={{ backgroundColor: expenseColor }} />
                            Expenses
                        </div>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="flex-1 pb-4">
                {/* Adjusted height to fill the flex container */}
                <ResponsiveContainer
                    width="100%"
                    height={320}
                    minWidth={0}
                    minHeight={320}
                    initialDimension={{ width: 640, height: 320 }}
                >
                    <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                            {/* Luxury linears - steeper fade out */}
                            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={incomeColor} stopOpacity={0.4} />
                                <stop offset="60%" stopColor={incomeColor} stopOpacity={0.05} />
                                <stop offset="100%" stopColor={incomeColor} stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={expenseColor} stopOpacity={0.4} />
                                <stop offset="60%" stopColor={expenseColor} stopOpacity={0.05} />
                                <stop offset="100%" stopColor={expenseColor} stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        {/* Extremely subtle horizontal grid only */}
                        <CartesianGrid vertical={false} stroke="currentColor" className="stroke-muted/30" strokeDasharray="4 4" />

                        {/* Axis Upgrades: Removed axis lines, tick marks, and enforced monospace */}
                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: "currentColor" }}
                            className="text-muted-foreground font-mono uppercase tracking-wider"
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v) => formatCurrency(v, true)}
                            tick={{ fontSize: 11, fill: "currentColor" }}
                            className="text-muted-foreground font-mono tracking-tight"
                            width={80}
                        />

                        {/* Custom Tooltip replacing default */}
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: "currentColor", strokeWidth: 1, strokeDasharray: "4 4", className: "stroke-border" }} />

                        <Area
                            type="natural" // Switched to natural for elegant, swooping curves
                            dataKey="income"
                            name="Income"
                            stroke={incomeColor}
                            strokeWidth={3} // Thicker, more confident lines
                            fill="url(#incomeGrad)"
                            activeDot={{ r: 6, fill: incomeColor, stroke: "var(--background)", strokeWidth: 2 }} // Beautiful glowing active dot
                            dot={false} // Hidden static dots for a cleaner look
                        />
                        <Area
                            type="natural"
                            dataKey="expenses"
                            name="Expenses"
                            stroke={expenseColor}
                            strokeWidth={3}
                            fill="url(#expenseGrad)"
                            activeDot={{ r: 6, fill: expenseColor, stroke: "var(--background)", strokeWidth: 2 }}
                            dot={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}