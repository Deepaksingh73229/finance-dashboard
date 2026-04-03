import { getMonthName } from "./helpers";
import { CATEGORY_COLORS } from "@/data/mockData";

export const calcSummary = (transactions) => {
    const income = transactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);
    return {
        income,
        expenses,
        balance: income - expenses,
        savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
    };
};

export const calcMonthlyData = (transactions) => {
    const monthMap = {};

    transactions.forEach((tx) => {
        const date = new Date(tx.date);
        const key = `${date.getFullYear()}-${date.getMonth()}`;
        if (!monthMap[key]) {
            monthMap[key] = {
                month: getMonthName(date.getMonth()),
                year: date.getFullYear(),
                sortKey: date.getFullYear() * 12 + date.getMonth(),
                income: 0,
                expenses: 0,
            };
        }
        if (tx.type === "income") monthMap[key].income += tx.amount;
        else monthMap[key].expenses += tx.amount;
    });

    return Object.values(monthMap)
        .sort((a, b) => a.sortKey - b.sortKey)
        .slice(-6)
        .map((m) => ({ ...m, balance: m.income - m.expenses }));
};

export const calcCategoryBreakdown = (transactions) => {
    const catMap = {};

    transactions
        .filter((t) => t.type === "expense")
        .forEach((tx) => {
            if (!catMap[tx.category]) catMap[tx.category] = 0;
            catMap[tx.category] += tx.amount;
        });

    const total = Object.values(catMap).reduce((s, v) => s + v, 0);

    return Object.entries(catMap)
        .map(([name, value]) => ({
            name,
            value,
            percentage: total > 0 ? ((value / total) * 100).toFixed(1) : 0,
            color: CATEGORY_COLORS[name] || "#a78bfa",
        }))
        .sort((a, b) => b.value - a.value);
};

export const calcInsights = (transactions) => {
    const now = new Date();
    const thisMonth = transactions.filter((t) => {
        const d = new Date(t.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const lastMonth = transactions.filter((t) => {
        const d = new Date(t.date);
        const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        return d.getMonth() === prev.getMonth() && d.getFullYear() === prev.getFullYear();
    });

    const thisMonthStats = calcSummary(thisMonth);
    const lastMonthStats = calcSummary(lastMonth);
    const categoryBreakdown = calcCategoryBreakdown(transactions);
    const highestCategory = categoryBreakdown[0];

    const expenseChange =
        lastMonthStats.expenses > 0
            ? (((thisMonthStats.expenses - lastMonthStats.expenses) / lastMonthStats.expenses) * 100).toFixed(1)
            : 0;

    const incomeChange =
        lastMonthStats.income > 0
            ? (((thisMonthStats.income - lastMonthStats.income) / lastMonthStats.income) * 100).toFixed(1)
            : 0;

    return {
        highestCategory,
        thisMonth: thisMonthStats,
        lastMonth: lastMonthStats,
        expenseChange: parseFloat(expenseChange),
        incomeChange: parseFloat(incomeChange),
        topCategories: categoryBreakdown.slice(0, 3),
        savingsRate: thisMonthStats.savingsRate.toFixed(1),
    };
};
