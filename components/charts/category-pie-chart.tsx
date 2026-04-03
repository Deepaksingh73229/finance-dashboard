"use client"

import { useStore } from "@/store/useStore"
import { calcCategoryBreakdown } from "@/utils/calculations"
import { formatCurrency } from "@/utils/helpers"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function CategoryPieChart() {
    const transactions = useStore((s) => s.transactions)
    const data = calcCategoryBreakdown(transactions).slice(0, 6)

    const CustomTooltip = ({ active, payload }: any) => {
        if (!active || !payload?.length) return null
        const d = payload[0].payload
        return (
            <div className="rounded-lg border bg-card p-3 shadow-md text-sm">
                <p className="font-semibold text-foreground">{d.name}</p>
                <p className="text-muted-foreground">{formatCurrency(d.value)}</p>
                <p className="font-medium">{d.percentage}% of total</p>
            </div>
        )
    }

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
                <CardDescription>Top expense categories</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="45%"
                            innerRadius={55}
                            outerRadius={90}
                            paddingAngle={3}
                            dataKey="value"
                        >
                            {data.map((entry, i) => (
                                <Cell key={i} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1.5 mt-2">
                    {data.slice(0, 4).map((item) => (
                        <div key={item.name} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <span className="size-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                                <span className="text-muted-foreground truncate max-w-[120px]">{item.name}</span>
                            </div>
                            <span className="font-medium tabular-nums">{item.percentage}%</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}