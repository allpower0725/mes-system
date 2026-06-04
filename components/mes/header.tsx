"use client"

import { Bell, Search, User, Clock } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function MesHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      {/* Left: Title & Search */}
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-semibold text-foreground">生產儀表板</h1>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜尋工單、設備..."
            className="h-9 w-64 rounded-md border border-border bg-input pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Right: Status & User */}
      <div className="flex items-center gap-4">
        {/* System Time */}
        <div className="hidden items-center gap-2 text-sm text-muted-foreground lg:flex">
          <Clock />
          <span className="font-mono">2024-01-15 14:32:45</span>
        </div>

        {/* Shift Indicator */}
        <Badge variant="outline" className="border-primary/50 bg-primary/10 text-primary">
          白班 A組
        </Badge>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="text-muted-foreground" />
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
            8
          </span>
        </Button>

        {/* User */}
        <div className="flex items-center gap-3">
          <Avatar className="size-9 border border-border">
            <AvatarFallback className="bg-primary/20 text-primary">王</AvatarFallback>
          </Avatar>
          <div className="hidden flex-col lg:flex">
            <span className="text-sm font-medium text-foreground">王建明</span>
            <span className="text-xs text-muted-foreground">生產主管</span>
          </div>
        </div>
      </div>
    </header>
  )
}
