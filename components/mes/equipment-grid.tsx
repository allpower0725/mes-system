"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const equipment = [
  { id: "SMT-01", name: "SMT 貼片機 1", status: "running", uptime: 98.5 },
  { id: "SMT-02", name: "SMT 貼片機 2", status: "running", uptime: 96.2 },
  { id: "SMT-03", name: "SMT 貼片機 3", status: "error", uptime: 45.8 },
  { id: "AOI-01", name: "AOI 檢測機 1", status: "running", uptime: 99.1 },
  { id: "AOI-02", name: "AOI 檢測機 2", status: "warning", uptime: 87.3 },
  { id: "SPI-01", name: "SPI 檢測機", status: "running", uptime: 97.8 },
  { id: "RFW-01", name: "回焊爐 1", status: "running", uptime: 94.6 },
  { id: "RFW-02", name: "回焊爐 2", status: "maintenance", uptime: 0 },
  { id: "ICT-01", name: "ICT 測試機", status: "running", uptime: 92.4 },
  { id: "FCT-01", name: "FCT 測試機", status: "running", uptime: 95.7 },
  { id: "PKG-01", name: "包裝機 1", status: "idle", uptime: 78.2 },
  { id: "PKG-02", name: "包裝機 2", status: "running", uptime: 89.1 },
]

const statusConfig: Record<string, { label: string; color: string; pulseColor: string }> = {
  running: { label: "運行", color: "bg-chart-1", pulseColor: "bg-chart-1" },
  warning: { label: "警告", color: "bg-chart-3", pulseColor: "bg-chart-3" },
  error: { label: "故障", color: "bg-destructive", pulseColor: "bg-destructive" },
  maintenance: { label: "維護", color: "bg-accent", pulseColor: "bg-accent" },
  idle: { label: "閒置", color: "bg-muted-foreground", pulseColor: "bg-muted-foreground" },
}

export function EquipmentGrid() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-foreground">
          設備狀態總覽
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {equipment.map((eq) => {
            const config = statusConfig[eq.status]
            return (
              <div
                key={eq.id}
                className="rounded-lg border border-border bg-muted/30 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">
                    {eq.id}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="relative">
                      <div className={cn("size-2 rounded-full", config.color)} />
                      {eq.status === "running" && (
                        <div
                          className={cn(
                            "absolute inset-0 size-2 animate-ping rounded-full opacity-75",
                            config.pulseColor
                          )}
                        />
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {config.label}
                    </span>
                  </div>
                </div>
                <p className="mt-2 truncate text-sm font-medium text-foreground">
                  {eq.name}
                </p>
                {eq.status !== "maintenance" && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    稼動率: <span className="font-mono">{eq.uptime}%</span>
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
