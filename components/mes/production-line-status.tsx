"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

const productionLines = [
  {
    id: "L01",
    name: "生產線 A1",
    status: "running",
    product: "PCB-2024-A",
    progress: 78,
    target: 5000,
    actual: 3890,
    efficiency: 96.2,
  },
  {
    id: "L02",
    name: "生產線 A2",
    status: "running",
    product: "PCB-2024-B",
    progress: 45,
    target: 4000,
    actual: 1802,
    efficiency: 92.8,
  },
  {
    id: "L03",
    name: "生產線 B1",
    status: "warning",
    product: "SMT-Module-X",
    progress: 62,
    target: 3000,
    actual: 1860,
    efficiency: 85.4,
  },
  {
    id: "L04",
    name: "生產線 B2",
    status: "stopped",
    product: "維護中",
    progress: 0,
    target: 0,
    actual: 0,
    efficiency: 0,
  },
  {
    id: "L05",
    name: "生產線 C1",
    status: "running",
    product: "Flex-PCB-01",
    progress: 91,
    target: 2500,
    actual: 2275,
    efficiency: 98.1,
  },
]

const statusConfig = {
  running: { label: "運行中", color: "bg-chart-1/20 text-chart-1 border-chart-1/30" },
  warning: { label: "警告", color: "bg-chart-3/20 text-chart-3 border-chart-3/30" },
  stopped: { label: "停機", color: "bg-destructive/20 text-destructive border-destructive/30" },
}

export function ProductionLineStatus() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">產線即時狀態</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {productionLines.map((line) => (
            <div
              key={line.id}
              className="rounded-lg border border-border bg-muted/30 p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-md bg-secondary font-mono text-sm font-bold text-secondary-foreground">
                    {line.id}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{line.name}</p>
                    <p className="text-sm text-muted-foreground">{line.product}</p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={cn("border", statusConfig[line.status].color)}
                >
                  {statusConfig[line.status].label}
                </Badge>
              </div>

              {line.status !== "stopped" && (
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">進度</span>
                    <span className="font-mono text-foreground">
                      {line.actual.toLocaleString()} / {line.target.toLocaleString()}
                    </span>
                  </div>
                  <Progress
                    value={line.progress}
                    className="h-2 bg-secondary"
                  />
                  <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>完成率: {line.progress}%</span>
                    <span>效率: {line.efficiency}%</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
