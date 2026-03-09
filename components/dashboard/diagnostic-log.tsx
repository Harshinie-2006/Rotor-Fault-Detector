'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Info, CheckCircle2, ListFilter, Terminal } from 'lucide-react'
import { useState } from 'react'

interface LogEntry {
  id: string
  timestamp: string
  message: string
  type: 'info' | 'warning' | 'success'
}

export default function DiagnosticLog() {
  const [logs] = useState<LogEntry[]>([
    {
      id: '1',
      timestamp: '10:45 AM',
      message: 'System initialized and connected to all sensors',
      type: 'success',
    },
    {
      id: '2',
      timestamp: '10:42 AM',
      message: 'Vibration spike detected on Z-axis - monitoring',
      type: 'warning',
    },
    {
      id: '3',
      timestamp: '10:38 AM',
      message: 'Acoustic sensor recalibrated successfully',
      type: 'success',
    },
    {
      id: '4',
      timestamp: '10:35 AM',
      message: 'Proximity sensor P1 - faulty condition detected',
      type: 'warning',
    },
    {
      id: '5',
      timestamp: '10:30 AM',
      message: 'AI model prediction: Normal rotor operation (98.2% confidence)',
      type: 'success',
    },
    {
      id: '6',
      timestamp: '10:25 AM',
      message: 'Maintenance window approaching - 12 days remaining',
      type: 'info',
    },
    {
      id: '7',
      timestamp: '10:20 AM',
      message: 'Temperature reading within normal range',
      type: 'success',
    },
    {
      id: '8',
      timestamp: '10:15 AM',
      message: 'Acoustic frequency variance detected - analyzing patterns',
      type: 'info',
    },
  ])

  const getIcon = (type: LogEntry['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-500" />
      case 'warning':
        return <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-500" />
      case 'info':
      default:
        return <Info className="w-4 h-4 flex-shrink-0 text-blue-500" />
    }
  }

  const getBadgeColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
      case 'warning':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/30'
      case 'info':
      default:
        return 'bg-blue-500/10 text-blue-500 border-blue-500/30'
    }
  }

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm h-full flex flex-col shadow-xl rounded-2xl overflow-hidden">
      <CardHeader className="pb-4 border-b border-border/50 bg-secondary/10 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Terminal className="w-5 h-5 text-accent" />
          Diagnostics
        </CardTitle>
        <ListFilter className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 h-[600px] p-6">
          <div className="space-y-6">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getBadgeColor(log.type)}`}>
                    {getIcon(log.type)}
                  </div>
                  <div className="w-px h-full bg-border mt-2 group-last:hidden" />
                </div>
                <div className="flex-1 min-w-0 pb-6">
                  <div className="flex items-center gap-2 justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{log.timestamp}</span>
                    <Badge variant="outline" className={`text-[10px] font-bold px-1.5 py-0 rounded-md ${getBadgeColor(log.type)}`}>
                      {log.type}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-foreground/90 leading-relaxed">{log.message}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

