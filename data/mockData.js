export const CATEGORIES = [
    "Food & Dining",
    "Transportation",
    "Shopping",
    "Entertainment",
    "Healthcare",
    "Utilities",
    "Rent",
    "Salary",
    "Freelance",
    "Investment",
    "Education",
    "Travel",
    "Others",
];

export const CATEGORY_COLORS = {
    "Food & Dining": "#f59e0b",
    "Transportation": "#3b82f6",
    "Shopping": "#ec4899",
    "Entertainment": "#8b5cf6",
    "Healthcare": "#ef4444",
    "Utilities": "#6b7280",
    "Rent": "#f97316",
    "Salary": "#10b981",
    "Freelance": "#14b8a6",
    "Investment": "#6366f1",
    "Education": "#84cc16",
    "Travel": "#0ea5e9",
    "Others": "#a78bfa",
};

const generateDate = (monthsAgo, day) => {
    const d = new Date();
    d.setMonth(d.getMonth() - monthsAgo);
    d.setDate(day);
    return d.toISOString();
};

export const mockTransactions = [
    // Current month
    { id: "t1", title: "Monthly Salary", amount: 85000, category: "Salary", type: "income", date: generateDate(0, 1) },
    { id: "t2", title: "Apartment Rent", amount: 22000, category: "Rent", type: "expense", date: generateDate(0, 2) },
    { id: "t3", title: "Grocery Shopping", amount: 3200, category: "Food & Dining", type: "expense", date: generateDate(0, 4) },
    { id: "t4", title: "Netflix Subscription", amount: 799, category: "Entertainment", type: "expense", date: generateDate(0, 5) },
    { id: "t5", title: "Freelance Project", amount: 15000, category: "Freelance", type: "income", date: generateDate(0, 6) },
    { id: "t6", title: "Uber Rides", amount: 1450, category: "Transportation", type: "expense", date: generateDate(0, 8) },
    { id: "t7", title: "Doctor Consultation", amount: 800, category: "Healthcare", type: "expense", date: generateDate(0, 9) },
    { id: "t8", title: "Online Course", amount: 2999, category: "Education", type: "expense", date: generateDate(0, 12) },
    { id: "t9", title: "Restaurant Dinner", amount: 1800, category: "Food & Dining", type: "expense", date: generateDate(0, 14) },
    { id: "t10", title: "Mutual Fund SIP", amount: 10000, category: "Investment", type: "expense", date: generateDate(0, 15) },
    { id: "t11", title: "Electricity Bill", amount: 1200, category: "Utilities", type: "expense", date: generateDate(0, 16) },
    { id: "t12", title: "Amazon Shopping", amount: 4500, category: "Shopping", type: "expense", date: generateDate(0, 18) },
    { id: "t13", title: "Weekend Trip", amount: 8000, category: "Travel", type: "expense", date: generateDate(0, 20) },

    // Last month
    { id: "t14", title: "Monthly Salary", amount: 85000, category: "Salary", type: "income", date: generateDate(1, 1) },
    { id: "t15", title: "Apartment Rent", amount: 22000, category: "Rent", type: "expense", date: generateDate(1, 2) },
    { id: "t16", title: "Grocery Shopping", amount: 2800, category: "Food & Dining", type: "expense", date: generateDate(1, 5) },
    { id: "t17", title: "Freelance Design", amount: 12000, category: "Freelance", type: "income", date: generateDate(1, 8) },
    { id: "t18", title: "Spotify Premium", amount: 119, category: "Entertainment", type: "expense", date: generateDate(1, 10) },
    { id: "t19", title: "Metro Pass", amount: 500, category: "Transportation", type: "expense", date: generateDate(1, 12) },
    { id: "t20", title: "Medical Checkup", amount: 1500, category: "Healthcare", type: "expense", date: generateDate(1, 14) },
    { id: "t21", title: "Mutual Fund SIP", amount: 10000, category: "Investment", type: "expense", date: generateDate(1, 15) },
    { id: "t22", title: "Internet Bill", amount: 699, category: "Utilities", type: "expense", date: generateDate(1, 16) },
    { id: "t23", title: "Clothing Purchase", amount: 3500, category: "Shopping", type: "expense", date: generateDate(1, 20) },
    { id: "t24", title: "Book Purchase", amount: 750, category: "Education", type: "expense", date: generateDate(1, 22) },
    { id: "t25", title: "Dividend Income", amount: 2500, category: "Investment", type: "income", date: generateDate(1, 25) },

    // 2 months ago
    { id: "t26", title: "Monthly Salary", amount: 85000, category: "Salary", type: "income", date: generateDate(2, 1) },
    { id: "t27", title: "Apartment Rent", amount: 22000, category: "Rent", type: "expense", date: generateDate(2, 2) },
    { id: "t28", title: "Goa Trip", amount: 18000, category: "Travel", type: "expense", date: generateDate(2, 5) },
    { id: "t29", title: "Grocery Shopping", amount: 3100, category: "Food & Dining", type: "expense", date: generateDate(2, 8) },
    { id: "t30", title: "Freelance Web Dev", amount: 20000, category: "Freelance", type: "income", date: generateDate(2, 10) },
    { id: "t31", title: "Gym Membership", amount: 2000, category: "Healthcare", type: "expense", date: generateDate(2, 12) },
    { id: "t32", title: "Mutual Fund SIP", amount: 10000, category: "Investment", type: "expense", date: generateDate(2, 15) },
    { id: "t33", title: "Electricity Bill", amount: 1350, category: "Utilities", type: "expense", date: generateDate(2, 16) },
    { id: "t34", title: "Birthday Gifts", amount: 5000, category: "Shopping", type: "expense", date: generateDate(2, 18) },
    { id: "t35", title: "Side Project Income", amount: 8000, category: "Freelance", type: "income", date: generateDate(2, 22) },

    // 3 months ago
    { id: "t36", title: "Monthly Salary", amount: 80000, category: "Salary", type: "income", date: generateDate(3, 1) },
    { id: "t37", title: "Apartment Rent", amount: 22000, category: "Rent", type: "expense", date: generateDate(3, 2) },
    { id: "t38", title: "Grocery Shopping", amount: 2600, category: "Food & Dining", type: "expense", date: generateDate(3, 6) },
    { id: "t39", title: "Annual Insurance", amount: 12000, category: "Healthcare", type: "expense", date: generateDate(3, 10) },
    { id: "t40", title: "Mutual Fund SIP", amount: 10000, category: "Investment", type: "expense", date: generateDate(3, 15) },
    { id: "t41", title: "Bonus Income", amount: 25000, category: "Salary", type: "income", date: generateDate(3, 20) },
    { id: "t42", title: "New Laptop", amount: 65000, category: "Shopping", type: "expense", date: generateDate(3, 22) },
    { id: "t43", title: "Freelance Logo", amount: 5000, category: "Freelance", type: "income", date: generateDate(3, 25) },
    { id: "t44", title: "Gas Bill", amount: 450, category: "Utilities", type: "expense", date: generateDate(3, 26) },

    // 4 months ago
    { id: "t45", title: "Monthly Salary", amount: 80000, category: "Salary", type: "income", date: generateDate(4, 1) },
    { id: "t46", title: "Apartment Rent", amount: 22000, category: "Rent", type: "expense", date: generateDate(4, 2) },
    { id: "t47", title: "Restaurant Week", amount: 5200, category: "Food & Dining", type: "expense", date: generateDate(4, 8) },
    { id: "t48", title: "Movie Marathon", amount: 1200, category: "Entertainment", type: "expense", date: generateDate(4, 12) },
    { id: "t49", title: "Freelance Content", amount: 9000, category: "Freelance", type: "income", date: generateDate(4, 15) },
    { id: "t50", title: "Mutual Fund SIP", amount: 10000, category: "Investment", type: "expense", date: generateDate(4, 15) },
    { id: "t51", title: "Phone Upgrade", amount: 45000, category: "Shopping", type: "expense", date: generateDate(4, 18) },
    { id: "t52", title: "Dividend Income", amount: 3200, category: "Investment", type: "income", date: generateDate(4, 25) },

    // 5 months ago
    { id: "t53", title: "Monthly Salary", amount: 80000, category: "Salary", type: "income", date: generateDate(5, 1) },
    { id: "t54", title: "Apartment Rent", amount: 20000, category: "Rent", type: "expense", date: generateDate(5, 2) },
    { id: "t55", title: "Grocery Shopping", amount: 2900, category: "Food & Dining", type: "expense", date: generateDate(5, 5) },
    { id: "t56", title: "Freelance Consulting", amount: 18000, category: "Freelance", type: "income", date: generateDate(5, 10) },
    { id: "t57", title: "Mutual Fund SIP", amount: 10000, category: "Investment", type: "expense", date: generateDate(5, 15) },
    { id: "t58", title: "Bus Pass", amount: 400, category: "Transportation", type: "expense", date: generateDate(5, 16) },
    { id: "t59", title: "Weekend Staycation", amount: 6000, category: "Travel", type: "expense", date: generateDate(5, 20) },
    { id: "t60", title: "Electricity + Water", amount: 1600, category: "Utilities", type: "expense", date: generateDate(5, 22) },
];
