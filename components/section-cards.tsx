"use client"

import { useStore } from "@/store/useStore"
import { calcSummary, calcInsights } from "@/utils/calculations"
import { formatCurrency } from "@/utils/helpers"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TrendingUpIcon, TrendingDownIcon, WalletIcon, ArrowUpIcon, ArrowDownIcon, PercentIcon } from "lucide-react"
import { AnimatedCounter } from "@/components/shared/animated-counter"

export function SectionCards() {
  const transactions = useStore((s) => s.transactions)
  const summary = calcSummary(transactions)
  const insights = calcInsights(transactions)

  const incomeChange = insights.incomeChange
  const expenseChange = insights.expenseChange
  const balanceChange = insights.thisMonth.balance - insights.lastMonth.balance
  const balancePct = insights.lastMonth.balance !== 0
    ? ((balanceChange / Math.abs(insights.lastMonth.balance)) * 100).toFixed(1)
    : 0

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <WalletIcon className="size-3.5" />
            Net Balance
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            <AnimatedCounter value={summary.balance} formatter={(v) => formatCurrency(v)} />
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className={Number(balancePct) >= 0 ? "text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800" : "text-red-600 border-red-200 bg-red-50"}>
              {Number(balancePct) >= 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
              {Number(balancePct) >= 0 ? "+" : ""}{balancePct}%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {balanceChange >= 0 ? "Up" : "Down"} {formatCurrency(Math.abs(balanceChange))} vs last month
            {balanceChange >= 0 ? <TrendingUpIcon className="size-4 text-emerald-500" /> : <TrendingDownIcon className="size-4 text-red-500" />}
          </div>
          <div className="text-muted-foreground">Income minus expenses</div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <ArrowUpIcon className="size-3.5 text-emerald-500" />
            Total Income
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            <AnimatedCounter value={summary.income} formatter={(v) => formatCurrency(v)} />
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className={incomeChange >= 0 ? "text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800" : "text-red-600 border-red-200 bg-red-50"}>
              {incomeChange >= 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
              {incomeChange >= 0 ? "+" : ""}{incomeChange}%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            This month: {formatCurrency(insights.thisMonth.income)}
            {incomeChange >= 0 ? <TrendingUpIcon className="size-4 text-emerald-500" /> : <TrendingDownIcon className="size-4 text-red-500" />}
          </div>
          <div className="text-muted-foreground">Last month: {formatCurrency(insights.lastMonth.income)}</div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <ArrowDownIcon className="size-3.5 text-red-500" />
            Total Expenses
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            <AnimatedCounter value={summary.expenses} formatter={(v) => formatCurrency(v)} />
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className={expenseChange <= 0 ? "text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800" : "text-red-600 border-red-200 bg-red-50"}>
              {expenseChange <= 0 ? <TrendingDownIcon /> : <TrendingUpIcon />}
              {expenseChange > 0 ? "+" : ""}{expenseChange}%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            This month: {formatCurrency(insights.thisMonth.expenses)}
            {expenseChange <= 0 ? <TrendingDownIcon className="size-4 text-emerald-500" /> : <TrendingUpIcon className="size-4 text-red-500" />}
          </div>
          <div className="text-muted-foreground">Last month: {formatCurrency(insights.lastMonth.expenses)}</div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription className="flex items-center gap-1.5">
            <PercentIcon className="size-3.5" />
            Savings Rate
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            <AnimatedCounter value={parseFloat(insights.savingsRate)} formatter={(v) => `${v.toFixed(1)}%`} />
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className={parseFloat(insights.savingsRate) >= 20 ? "text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800" : "text-amber-600 border-amber-200 bg-amber-50"}>
              {parseFloat(insights.savingsRate) >= 20 ? <TrendingUpIcon /> : <TrendingDownIcon />}
              {parseFloat(insights.savingsRate) >= 20 ? "Healthy" : "Low"}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {parseFloat(insights.savingsRate) >= 20 ? "On track for goals" : "Consider reducing expenses"}
            {parseFloat(insights.savingsRate) >= 20 ? <TrendingUpIcon className="size-4 text-emerald-500" /> : <TrendingDownIcon className="size-4 text-amber-500" />}
          </div>
          <div className="text-muted-foreground">Target: 20% or higher</div>
        </CardFooter>
      </Card>
    </div>
  )
}