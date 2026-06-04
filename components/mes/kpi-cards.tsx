"use client"

import { TrendingUp, TrendingDown, Activity, Package, CheckCircle2, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const kpiData = [
  {
    title: "今日產量",
    value: "12,847",
    unit: "件",
    change: "+8.2%",
    trend: "up",
    icon: Package,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "設備稼動率",
    value: "94.6",
    unit: "%",
    change: "+2.1%",
    trend: "up",
    icon: Activity,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    title: "良品率",
    value: "98.3",
    unit: "%",
    change: "-0.3%",
    trend: "down",
    icon: CheckCircle2,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    title: "異常件數",
    value: "7",
    unit: "件",
    change: "+3",
    trend: "down",
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
]

export function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpiData.map((kpi) => (
        <Card key={kpi.title} className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {kpi.title}
            </CardTitle>
            <div className={cn("rounded-md p-2", kpi.bgColor)}>
              <kpi.icon className={cn("size-4", kpi.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-foreground">{kpi.value}</span>
              <span className="text-sm text-muted-foreground">{kpi.unit}</span>
            </div>
            <div className="mt-2 flex items-center gap-1 text-sm">
              {kpi.trend === "up" ? (
                <TrendingUp className="size-4 text-chart-1" />
              ) : (
                <TrendingDown className="size-4 text-destructive" />
              )}
              <span
                className={cn(
                  kpi.trend === "up" && kpi.title !== "異常件數"
                    ? "text-chart-1"
                    : "text-destructive"
                )}
              >
                {kpi.change}
              </span>
              <span className="text-muted-foreground">較昨日</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
