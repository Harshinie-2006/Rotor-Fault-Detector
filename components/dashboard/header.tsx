import { Server, Settings, User, Bell, Sun, Moon, Laptop, CheckCircle2, AlertTriangle, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useTheme } from 'next-themes'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from 'react'

interface HeaderProps {
  isOnline: boolean
}

const notifications = [
  {
    id: 1,
    title: "System Online",
    description: "All sensors reporting stable telemetry.",
    time: "Just now",
    type: "success",
    icon: CheckCircle2,
    color: "text-emerald-500"
  },
  {
    id: 2,
    title: "Component Warning",
    description: "Proximity Sensor P1 showing abnormal gap.",
    time: "10m ago",
    type: "warning",
    icon: AlertTriangle,
    color: "text-amber-500"
  },
  {
    id: 3,
    title: "Database Sync",
    description: "Successfully synced with MongoDB cluster.",
    time: "1h ago",
    type: "info",
    icon: Info,
    color: "text-blue-500"
  }
]

export default function Header({ isOnline }: HeaderProps) {
  const { setTheme, theme } = useTheme()
  const [unreadCount, setUnreadCount] = useState(notifications.length)

  return (
    <header className="bg-background/80 border-b border-border/50 sticky top-0 z-50 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(var(--accent),0.3)]">
            <Server className="text-accent-foreground" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black text-foreground tracking-tighter">PREDICTIVE<span className="text-accent">MIND</span></h1>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Industrial Intelligence Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 mr-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/30 rounded-full border border-border/50">
              <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]'}`} />
              <span className="text-xs font-bold text-foreground">{isOnline ? 'NETWORK ONLINE' : 'NETWORK OFFLINE'}</span>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <div className="relative cursor-pointer hover:opacity-80 transition-opacity p-2">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  {unreadCount > 0 && (
                    <div className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center rounded-full border-2 border-background">
                      {unreadCount}
                    </div>
                  )}
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-80 bg-card/95 backdrop-blur-xl border-border/50 shadow-2xl p-0 rounded-2xl overflow-hidden mt-2">
                <div className="p-4 bg-secondary/20 border-b border-border/50 flex justify-between items-center">
                  <h3 className="font-bold text-sm uppercase tracking-tight">System Notifications</h3>
                  <button
                    onClick={() => setUnreadCount(0)}
                    className="text-[10px] font-bold text-accent hover:underline uppercase"
                  >
                    Mark All Read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-4 border-b border-border/10 hover:bg-secondary/20 transition-colors flex gap-4">
                      <div className={`mt-1 p-2 rounded-lg bg-secondary/50 ${n.color}`}>
                        <n.icon size={16} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-foreground">{n.title}</p>
                        <p className="text-[10px] text-muted-foreground leading-relaxed">{n.description}</p>
                        <p className="text-[9px] font-bold text-accent/60 uppercase">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="p-2 hover:bg-secondary/30 rounded-lg cursor-pointer transition-all active:scale-95">
                  <Settings className="w-5 h-5 text-muted-foreground hover:rotate-90 transition-all duration-300" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-card border-border/50 shadow-2xl rounded-2xl p-2 mt-2">
                <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-3 py-2">System Config</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <div className="p-1 space-y-1">
                  <DropdownMenuItem onClick={() => setTheme("light")} className="rounded-xl flex items-center justify-between gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground p-3 transition-all">
                    <div className="flex items-center gap-3">
                      <Sun size={16} />
                      <span className="font-bold text-sm">Light Mode</span>
                    </div>
                    {theme === 'light' && <div className="w-1.5 h-1.5 bg-accent rounded-full" />}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")} className="rounded-xl flex items-center justify-between gap-2 cursor-pointer focus:bg-accent focus:text-accent-foreground p-3 transition-all">
                    <div className="flex items-center gap-3">
                      <Moon size={16} />
                      <span className="font-bold text-sm">Dark Mode</span>
                    </div>
                    {theme === 'dark' && <div className="w-1.5 h-1.5 bg-accent rounded-full" />}
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-3 pl-6 border-l border-border/50">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-foreground">Operator #402</p>
              <p className="text-[10px] font-medium text-muted-foreground">Admin Access</p>
            </div>
            <div className="w-9 h-9 bg-secondary rounded-full flex items-center justify-center border border-border hover:border-accent transition-colors cursor-pointer overflow-hidden">
              <User className="text-muted-foreground" size={20} />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

