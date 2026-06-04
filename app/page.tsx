import { MesSidebar } from "@/components/mes/sidebar"
import { MesHeader } from "@/components/mes/header"
import { KpiCards } from "@/components/mes/kpi-cards"
import { ProductionLineStatus } from "@/components/mes/production-line-status"
import { ProductionChart } from "@/components/mes/production-chart"
import { WorkOrderTable } from "@/components/mes/work-order-table"
import { AlertList } from "@/components/mes/alert-list"
import { EquipmentGrid } from "@/components/mes/equipment-grid"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function MesDashboard() {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <MesSidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <MesHeader />

        {/* Dashboard Content */}
        <ScrollArea className="flex-1">
          <main className="p-6">
            {/* KPI Cards */}
            <KpiCards />

            {/* Main Grid */}
            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {/* Left Column - Charts & Tables */}
              <div className="flex flex-col gap-6 lg:col-span-2">
                {/* Production Chart */}
                <ProductionChart />

                {/* Tabs for Tables */}
                <Tabs defaultValue="workorders" className="w-full">
                  <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted">
                    <TabsTrigger value="workorders">工單管理</TabsTrigger>
                    <TabsTrigger value="equipment">設備監控</TabsTrigger>
                  </TabsList>
                  <TabsContent value="workorders" className="mt-4">
                    <WorkOrderTable />
                  </TabsContent>
                  <TabsContent value="equipment" className="mt-4">
                    <EquipmentGrid />
                  </TabsContent>
                </Tabs>
              </div>

              {/* Right Column - Status & Alerts */}
              <div className="flex flex-col gap-6">
                <ProductionLineStatus />
                <AlertList />
              </div>
            </div>
          </main>
        </ScrollArea>
      </div>
    </div>
  )
}
