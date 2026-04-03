export const nanoid = () =>
    Math.random().toString(36).slice(2, 11) + Date.now().toString(36);

export const formatCurrency = (amount, compact = false) => {
    if (compact && amount >= 100000) {
        return `₹${(amount / 100000).toFixed(1)}L`;
    }
    if (compact && amount >= 1000) {
        return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount);
};

export const formatDate = (dateStr, format = "short") => {
    const date = new Date(dateStr);
    if (format === "short") {
        return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
    }
    if (format === "long") {
        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    }
    if (format === "relative") {
        const now = new Date();
        const diff = now - date;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (seconds < 60) return "Just now";
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        if (days < 7) return `${days}d ago`;
        return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
    }
    if (format === "month-year") {
        return date.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    }
    return date.toLocaleDateString("en-IN");
};

export const getMonthName = (monthIndex) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[monthIndex];
};
