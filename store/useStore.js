import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { mockTransactions } from "@/utils/mockData";
import { nanoid } from "@/utils/helpers";

const defaultFeatureFlags = {
    canAdd: true,
    canEdit: true,
    canDelete: true,
    canDownload: true,
    canViewInsights: true,
};

const createNotification = (type, message, actor = null) => ({
    id: nanoid(),
    type, // 'feature_change' | 'transaction_add' | 'transaction_edit' | 'transaction_delete' | 'role_change'
    message,
    actor,
    timestamp: new Date().toISOString(),
    read: false,
});

export const useStore = create(
    persist(
        (set, get) => ({
            // ─── Role ────────────────────────────────────────────────────────
            role: "admin", // "admin" | "viewer"

            setRole: (role) => {
                const prevRole = get().role;
                set({ role });
                // Notify all about role switch
                get().addNotification(
                    createNotification(
                        "role_change",
                        `Role switched from ${prevRole} to ${role}`,
                        "System"
                    )
                );
            },

            // ─── Feature Flags ───────────────────────────────────────────────
            featureFlags: { ...defaultFeatureFlags },

            setFeatureFlag: (key, value) => {
                set((state) => ({
                    featureFlags: { ...state.featureFlags, [key]: value },
                }));
                const label = {
                    canAdd: "Add Transaction",
                    canEdit: "Edit Transaction",
                    canDelete: "Delete Transaction",
                    canDownload: "Download CSV",
                    canViewInsights: "View Insights",
                }[key];
                get().addNotification(
                    createNotification(
                        "feature_change",
                        `Feature "${label}" has been ${value ? "enabled" : "disabled"} for Viewers`,
                        "Admin"
                    )
                );
            },

            // ─── Transactions ────────────────────────────────────────────────
            transactions: mockTransactions,

            addTransaction: (tx) => {
                const newTx = { ...tx, id: nanoid(), date: tx.date || new Date().toISOString() };
                set((state) => ({ transactions: [newTx, ...state.transactions] }));
                get().addNotification(
                    createNotification(
                        "transaction_add",
                        `New ${tx.type} transaction added: "${tx.title}" (₹${tx.amount})`,
                        get().role === "admin" ? "Admin" : "Viewer"
                    )
                );
                return newTx;
            },

            editTransaction: (id, updates) => {
                set((state) => ({
                    transactions: state.transactions.map((tx) =>
                        tx.id === id ? { ...tx, ...updates } : tx
                    ),
                }));
                get().addNotification(
                    createNotification(
                        "transaction_edit",
                        `Transaction "${updates.title || id}" was updated`,
                        get().role === "admin" ? "Admin" : "Viewer"
                    )
                );
            },

            deleteTransaction: (id) => {
                const tx = get().transactions.find((t) => t.id === id);
                set((state) => ({
                    transactions: state.transactions.filter((t) => t.id !== id),
                    deletedTransaction: tx,
                    deletedAt: Date.now(),
                }));
                get().addNotification(
                    createNotification(
                        "transaction_delete",
                        `Transaction "${tx?.title}" was deleted`,
                        get().role === "admin" ? "Admin" : "Viewer"
                    )
                );
            },

            // Undo delete
            deletedTransaction: null,
            deletedAt: null,
            undoDelete: () => {
                const { deletedTransaction } = get();
                if (!deletedTransaction) return;
                set((state) => ({
                    transactions: [deletedTransaction, ...state.transactions],
                    deletedTransaction: null,
                    deletedAt: null,
                }));
            },
            clearDeleted: () => set({ deletedTransaction: null, deletedAt: null }),

            // ─── Filters ─────────────────────────────────────────────────────
            filters: {
                search: "",
                category: "all",
                type: "all",
                dateRange: "all",
                sortBy: "date",
                sortOrder: "desc",
            },

            setFilter: (key, value) =>
                set((state) => ({ filters: { ...state.filters, [key]: value } })),

            resetFilters: () =>
                set({
                    filters: {
                        search: "",
                        category: "all",
                        type: "all",
                        dateRange: "all",
                        sortBy: "date",
                        sortOrder: "desc",
                    },
                }),

            // ─── Notifications ───────────────────────────────────────────────
            notifications: [],

            addNotification: (notification) =>
                set((state) => ({
                    notifications: [notification, ...state.notifications].slice(0, 100),
                })),

            markAllRead: () =>
                set((state) => ({
                    notifications: state.notifications.map((n) => ({ ...n, read: true })),
                })),

            markRead: (id) =>
                set((state) => ({
                    notifications: state.notifications.map((n) =>
                        n.id === id ? { ...n, read: true } : n
                    ),
                })),

            clearNotifications: () => set({ notifications: [] }),

            // ─── UI State ────────────────────────────────────────────────────
            isAddModalOpen: false,
            editingTransaction: null,
            isLoading: false,

            setAddModalOpen: (open) => set({ isAddModalOpen: open }),
            setEditingTransaction: (tx) => set({ editingTransaction: tx }),
            setLoading: (loading) => set({ isLoading: loading }),
        }),
        {
            name: "finflow-storage",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                role: state.role,
                featureFlags: state.featureFlags,
                transactions: state.transactions,
                notifications: state.notifications,
            }),
        }
    )
);

// Derived selectors
export const useFilteredTransactions = () => {
    const transactions = useStore((s) => s.transactions);
    const filters = useStore((s) => s.filters);

    return transactions
        .filter((tx) => {
            const matchSearch =
                !filters.search ||
                tx.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                tx.category.toLowerCase().includes(filters.search.toLowerCase());
            const matchCategory =
                filters.category === "all" || tx.category === filters.category;
            const matchType = filters.type === "all" || tx.type === filters.type;

            let matchDate = true;
            if (filters.dateRange !== "all") {
                const txDate = new Date(tx.date);
                const now = new Date();
                if (filters.dateRange === "month") {
                    matchDate =
                        txDate.getMonth() === now.getMonth() &&
                        txDate.getFullYear() === now.getFullYear();
                } else if (filters.dateRange === "year") {
                    matchDate = txDate.getFullYear() === now.getFullYear();
                } else if (filters.dateRange === "week") {
                    const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
                    matchDate = txDate >= weekAgo;
                }
            }

            return matchSearch && matchCategory && matchType && matchDate;
        })
        .sort((a, b) => {
            const order = filters.sortOrder === "asc" ? 1 : -1;
            if (filters.sortBy === "date") {
                return (new Date(a.date) - new Date(b.date)) * order;
            }
            if (filters.sortBy === "amount") {
                return (a.amount - b.amount) * order;
            }
            if (filters.sortBy === "title") {
                return a.title.localeCompare(b.title) * order;
            }
            return 0;
        });
};

export const useUnreadCount = () =>
    useStore((s) => s.notifications.filter((n) => !n.read).length);
