"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const workOrders = [
  {
    id: "WO-2024-0156",
    product: "PCB-2024-A",
    quantity: 5000,
    completed: 3890,
    status: "進行中",
    priority: "高",
    dueDate: "2024-01-15",
  },
  {
    id: "WO-2024-0157",
    product: "PCB-2024-B",
    quantity: 4000,
    completed: 1802,
    status: "進行中",
    priority: "中",
    dueDate: "2024-01-16",
  },
  {
    id: "WO-2024-0158",
    product: "SMT-Module-X",
    quantity: 3000,
    completed: 1860,
    status: "延遲",
    priority: "高",
    dueDate: "2024-01-14",
  },
  {
    id: "WO-2024-0159",
    product: "Flex-PCB-01",
    quantity: 2500,
    completed: 2275,
    status: "進行中",
    priority: "低",
    dueDate: "2024-01-17",
  },
  {
    id: "WO-2024-0160",
    product: "HDI-Board-02",
    quantity: 1500,
    completed: 0,
    status: "待排程",
    priority: "中",
    dueDate: "2024-01-18",
  },
]

const statusColors: Record<string, string> = {
  "進行中": "bg-primary/20 text-primary border-primary/30",
  "延遲": "bg-destructive/20 text-destructive border-destructive/30",
  "待排程": "bg-chart-3/20 text-chart-3 border-chart-3/30",
  "已完成": "bg-chart-1/20 text-chart-1 border-chart-1/30",
}

const priorityColors: Record<string, string> = {
  "高": "bg-destructive/20 text-destructive",
  "中": "bg-chart-3/20 text-chart-3",
  "低": "bg-muted text-muted-foreground",
}

export function WorkOrderTable() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-foreground">
            工單列表
          </CardTitle>
          <Badge variant="outline" className="border-border text-muted-foreground">
            共 {workOrders.length} 筆
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">工單編號</TableHead>
              <TableHead className="text-muted-foreground">產品</TableHead>
              <TableHead className="text-right text-muted-foreground">數量</TableHead>
              <TableHead className="text-right text-muted-foreground">完成數</TableHead>
              <TableHead className="text-muted-foreground">狀態</TableHead>
              <TableHead className="text-muted-foreground">優先級</TableHead>
              <TableHead className="text-muted-foreground">交期</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {workOrders.map((order) => (
              <TableRow key={order.id} className="border-border hover:bg-muted/50">
                <TableCell className="font-mono text-sm text-foreground">
                  {order.id}
                </TableCell>
                <TableCell className="text-foreground">{order.product}</TableCell>
                <TableCell className="text-right font-mono text-muted-foreground">
                  {order.quantity.toLocaleString()}
                </TableCell>
                <TableCell className="text-right font-mono text-foreground">
                  {order.completed.toLocaleString()}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn("border", statusColors[order.status])}
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={cn("border-0", priorityColors[order.priority])}>
                    {order.priority}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-sm text-muted-foreground">
                  {order.dueDate}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
