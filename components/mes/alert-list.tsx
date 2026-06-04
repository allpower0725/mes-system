"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { AlertTriangle, AlertCircle, Info, CheckCircle } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "error",
    title: "設備故障警報",
    message: "生產線 B1 SMT 機台溫度異常，已自動停機",
    time: "2 分鐘前",
    location: "B1-SMT-03",
  },
  {
    id: 2,
    type: "warning",
    title: "物料不足預警",
    message: "電阻 R0402 庫存低於安全水位，請盡快補貨",
    time: "15 分鐘前",
    location: "倉庫 A",
  },
  {
    id: 3,
    type: "warning",
    title: "品質異常",
    message: "生產線 A2 連續 3 片 AOI 檢測不良",
    time: "28 分鐘前",
    location: "A2-AOI-01",
  },
  {
    id: 4,
    type: "info",
    title: "維護提醒",
    message: "生產線 C1 回焊爐預計需於明日進行定期保養",
    time: "1 小時前",
    location: "C1-Reflow",
  },
  {
    id: 5,
    type: "success",
    title: "工單完成",
    message: "工單 WO-2024-0153 已完成，良品率 99.2%",
    time: "2 小時前",
    location: "生產線 A1",
  },
  {
    id: 6,
    type: "error",
    title: "品質異常",
    message: "批次 BT-20240115-002 SPI 檢測發現錫膏偏移",
    time: "3 小時前",
    location: "A1-SPI-01",
  },
]

const alertConfig = {
  error: {
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
  },
  warning: {
    icon: AlertCircle,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    borderColor: "border-chart-3/30",
  },
  info: {
    icon: Info,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/30",
  },
  success: {
    icon: CheckCircle,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    borderColor: "border-chart-1/30",
  },
}

export function AlertList() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-foreground">
            系統警報
          </CardTitle>
          <Badge variant="destructive">
            {alerts.filter((a) => a.type === "error").length} 緊急
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-80">
          <div className="flex flex-col gap-2 p-4 pt-0">
            {alerts.map((alert) => {
              const config = alertConfig[alert.type as keyof typeof alertConfig]
              const Icon = config.icon
              return (
                <div
                  key={alert.id}
                  className={cn(
                    "rounded-lg border p-3",
                    config.bgColor,
                    config.borderColor
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn("mt-0.5", config.color)}>
                      <Icon className="size-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className={cn("text-sm font-medium", config.color)}>
                          {alert.title}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {alert.time}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-foreground/80">
                        {alert.message}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        位置: {alert.location}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
