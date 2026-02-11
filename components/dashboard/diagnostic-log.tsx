'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Info, CheckCircle2 } from 'lucide-react'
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
        return <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-accent" />
      case 'warning':
        return <AlertCircle className="w-4 h-4 flex-shrink-0 text-destructive" />
      case 'info':
      default:
        return <Info className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
    }
  }

  const getBadgeColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'success':
        return 'bg-accent/10 text-accent border-accent/30'
      case 'warning':
        return 'bg-destructive/10 text-destructive border-destructive/30'
      case 'info':
      default:
        return 'bg-muted text-muted-foreground border-border'
    }
  }

  return (
    <Card className="bg-card border-border h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">System Events</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <ScrollArea className="flex-1 h-96 pr-4">
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-3 pb-3 border-b border-border last:border-b-0">
                {getIcon(log.type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 justify-between">
                    <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                    <Badge variant="outline" className={`text-xs ${getBadgeColor(log.type)}`}>
                      {log.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground mt-1 break-words">{log.message}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
