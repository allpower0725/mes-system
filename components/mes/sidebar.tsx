"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  Factory,
  ClipboardList,
  BarChart3,
  Settings,
  Bell,
  Users,
  Package,
  Wrench,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const menuItems = [
  { icon: LayoutDashboard, label: "儀表板", href: "#", active: true },
  { icon: Factory, label: "生產監控", href: "#", badge: "3" },
  { icon: ClipboardList, label: "工單管理", href: "#" },
  { icon: Package, label: "物料管理", href: "#" },
  { icon: Wrench, label: "設備管理", href: "#", badge: "2" },
  { icon: BarChart3, label: "品質管控", href: "#" },
  { icon: AlertTriangle, label: "異常警報", href: "#", badge: "5" },
  { icon: Users, label: "人員管理", href: "#" },
  { icon: Settings, label: "系統設定", href: "#" },
]

export function MesSidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-md bg-primary">
              <Factory className="text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">MES</span>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto flex size-8 items-center justify-center rounded-md bg-primary">
            <Factory className="text-primary-foreground" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3">
        <ul className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <li key={item.label}>
              {collapsed ? (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                          item.active
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <item.icon className="mx-auto shrink-0" />
                      </a>
                    }
                  />
                  <TooltipContent side="right">
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              ) : (
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    item.active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="bg-destructive/20 text-destructive">
                      {item.badge}
                    </Badge>
                  )}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-border p-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
          {!collapsed && <span>收合側邊欄</span>}
        </button>
      </div>
    </aside>
  )
}
