"use client"

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const productionData = [
  { time: "00:00", output: 0, target: 0 },
  { time: "02:00", output: 420, target: 500 },
  { time: "04:00", output: 890, target: 1000 },
  { time: "06:00", output: 1350, target: 1500 },
  { time: "08:00", output: 2100, target: 2000 },
  { time: "10:00", output: 3200, target: 3000 },
  { time: "12:00", output: 4100, target: 4000 },
  { time: "14:00", output: 5300, target: 5000 },
  { time: "16:00", output: 6800, target: 6500 },
  { time: "18:00", output: 8200, target: 8000 },
  { time: "20:00", output: 10500, target: 10000 },
  { time: "22:00", output: 12100, target: 11500 },
  { time: "24:00", output: 12847, target: 12500 },
]

export function ProductionChart() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-foreground">
            產量趨勢
          </CardTitle>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">實際產量</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-accent" />
              <span className="text-muted-foreground">目標產量</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={productionData}>
              <defs>
                <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.18 165)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.18 165)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.55 0.15 250)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.55 0.15 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.01 250)"
                vertical={false}
              />
              <XAxis
                dataKey="time"
                stroke="oklch(0.65 0 0)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="oklch(0.65 0 0)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.18 0.01 250)",
                  border: "1px solid oklch(0.28 0.01 250)",
                  borderRadius: "8px",
                  color: "oklch(0.95 0 0)",
                }}
                labelStyle={{ color: "oklch(0.65 0 0)" }}
              />
              <Area
                type="monotone"
                dataKey="target"
                stroke="oklch(0.55 0.15 250)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorTarget)"
              />
              <Area
                type="monotone"
                dataKey="output"
                stroke="oklch(0.65 0.18 165)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorOutput)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
