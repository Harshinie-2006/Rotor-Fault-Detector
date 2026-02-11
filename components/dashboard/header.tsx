import { Server } from 'lucide-react'

interface HeaderProps {
  isOnline: boolean
}

export default function Header({ isOnline }: HeaderProps) {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Predictive Maintenance Lab</h1>
          <p className="text-sm text-muted-foreground mt-1">Industrial Rotor Fault Detection Dashboard</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Backend Status</p>
            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-accent animate-pulse' : 'bg-destructive'
                  }`}
              />
              <span className={`text-sm font-medium ${isOnline ? 'text-accent' : 'text-destructive'}`}>
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
          <Server className="text-muted-foreground" size={24} />
        </div>
      </div>
    </header>
  )
}
