"use client"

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
      <SidebarInset>
        <SiteHeader title="Dashboard" />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
                <div className="xl:col-span-2">
                  <BalanceTrendChart />
                </div>
                <div>
                  <CategoryPieChart />
                </div>
              </div>
              <div className="px-4 lg:px-6">
                <TransactionList limit={8} showAddButton />
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
      <TransactionModal />
      <UndoToast />
      <Toaster richColors />
    </SidebarProvider>
  )
}