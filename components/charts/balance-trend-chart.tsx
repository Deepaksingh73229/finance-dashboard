"use client"

import { useStore } from "@/store/useStore"
import { calcMonthlyData } from "@/utils/calculations"
import { formatCurrency } from "@/utils/helpers"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function BalanceTrendChart() {
    const transactions = useStore((s) => s.transactions)
    const data = calcMonthlyData(transactions)

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (!active || !payload?.length) return null
        return (
            <div className="rounded-lg border bg-card p-3 shadow-md text-sm">
                <p className="font-semibold mb-2 text-foreground">{label}</p>
                {payload.map((entry: any) => (
                    <p key={entry.dataKey} style={{ color: entry.color }} className="flex justify-between gap-4">
                        <span>{entry.name}:</span>
                        <span className="font-medium">{formatCurrency(entry.value)}</span>
                    </p>
                ))}
            </div>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Balance Trend</CardTitle>
                <CardDescription>Income vs Expenses over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                        <defs>
                            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                        <YAxis tickFormatter={(v) => formatCurrency(v, true)} tick={{ fontSize: 11 }} className="text-muted-foreground" width={70} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Area
                            type="monotone"
                            dataKey="income"
                            name="Income"
                            stroke="#10b981"
                            strokeWidth={2}
                            fill="url(#incomeGrad)"
                            dot={{ fill: "#10b981", r: 3 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="expenses"
                            name="Expenses"
                            stroke="#ef4444"
                            strokeWidth={2}
                            fill="url(#expenseGrad)"
                            dot={{ fill: "#ef4444", r: 3 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}