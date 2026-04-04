"use client"

import { motion, type Variants } from "framer-motion"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SectionCards } from "@/components/section-cards"
import { BalanceTrendChart } from "@/components/charts/balance-trend-chart"
import { CategoryPieChart } from "@/components/charts/category-pie-chart"
import { TransactionList } from "@/components/transactions/transaction-list"
import { TransactionModal } from "@/components/transactions/transaction-modal"
import { UndoToast } from "@/components/shared/undo-toast"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"

// --- Animation Variants ---
// These create that premium, physics-based staggered entrance
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12, // The delay between each section animating in
      delayChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0, scale: 0.98 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
      mass: 0.8
    },
  },
}

export default function Page() {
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

      {/* Added a subtle linear background to the inset for a more premium canvas feel */}
      <SidebarInset className="bg-linear-to-br from-background to-muted/30">
        <SiteHeader title="Dashboard" />

        <div className="flex flex-1 flex-col relative z-10">
          <div className="@container/main flex flex-1 flex-col gap-2">

            {/* Wrap the main content in a motion.div to orchestrate the stagger 
              We use 'initial' and 'animate' to trigger it on mount
            */}
            <motion.div
              className="flex flex-col gap-4 py-4 md:gap-6 md:py-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Top Level Metrics */}
              <motion.div variants={itemVariants}>
                <SectionCards />
              </motion.div>

              {/* Charts Section */}
              <motion.div
                className="px-4 lg:px-6 grid grid-cols-1 gap-4 xl:grid-cols-3"
                variants={itemVariants}
              >
                <div className="min-w-0 xl:col-span-2">
                  <BalanceTrendChart />
                </div>
                <div className="min-w-0">
                  <CategoryPieChart />
                </div>
              </motion.div>

              {/* Transactions Section */}
              <motion.div
                className="px-4 lg:px-6"
                variants={itemVariants}
              >
                <TransactionList limit={8} showAddButton />
              </motion.div>
            </motion.div>

          </div>
        </div>
      </SidebarInset>

      <TransactionModal />
      <UndoToast />
      <Toaster richColors />
    </SidebarProvider>
  )
}