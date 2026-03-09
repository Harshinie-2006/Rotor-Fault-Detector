'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Calendar, AlertTriangle, CheckCircle, Activity } from 'lucide-react'

interface HistoryEntry {
  id: string
  date: string
  event: string
  status: 'Normal' | 'Warning' | 'Critical' | 'Maintenance'
  details: string
}

interface SensorHistoryModalProps {
  sensor: {
    id: string
    name: string
    status: string
  } | null
  isOpen: boolean
  onClose: () => void
}

const mockHistory: Record<string, HistoryEntry[]> = {
  '1': [
    { id: 'h1', date: '2024-11-15', event: 'Sensor Replaced', status: 'Normal', details: 'Routine replacement after 12 months' },
    { id: 'h2', date: '2024-10-02', event: 'Maintenance Check', status: 'Maintenance', details: 'Calibration adjustment' },
    { id: 'h3', date: '2024-08-20', event: 'High Vibration', status: 'Warning', details: 'Temporary spike during peak load' },
  ],
  '5': [
    { id: 'h1', date: '2024-12-01', event: 'Critical Fault', status: 'Critical', details: 'Inconsistent proximity readings' },
    { id: 'h2', date: '2023-08-10', event: 'Sensor Replaced', status: 'Normal', details: 'Post-overhaul installation' },
  ],
}

const defaultHistory: HistoryEntry[] = [
  { id: 'd1', date: '2024-12-05', event: 'Daily Health Scan', status: 'Normal', details: 'All parameters within range' },
  { id: 'd2', date: '2024-11-20', event: 'Weekly Calibration', status: 'Normal', details: 'Auto-calibration successful' },
  { id: 'd3', date: '2024-10-15', event: 'Firmware Update', status: 'Normal', details: 'Version 2.4.1 applied' },
]

export default function SensorHistoryModal({ sensor, isOpen, onClose }: SensorHistoryModalProps) {
  if (!sensor) return null

  const history = mockHistory[sensor.id] || defaultHistory

  const getStatusBadge = (status: HistoryEntry['status']) => {
    switch (status) {
      case 'Normal':
        return <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/20">Normal</Badge>
      case 'Warning':
        return <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/30 hover:bg-amber-500/20">Warning</Badge>
      case 'Critical':
        return <Badge className="bg-rose-500/10 text-rose-500 border-rose-500/30 hover:bg-rose-500/20">Critical</Badge>
      case 'Maintenance':
        return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/30 hover:bg-blue-500/20">Maintenance</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getStatusIcon = (status: HistoryEntry['status']) => {
    switch (status) {
      case 'Normal':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />
      case 'Warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500" />
      case 'Critical':
        return <AlertTriangle className="w-4 h-4 text-rose-500" />
      case 'Maintenance':
        return <Activity className="w-4 h-4 text-blue-500" />
      default:
        return null
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card border-border sm:rounded-2xl shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Activity className="w-6 h-6 text-accent" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold text-foreground">{sensor.name} History</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Historical performance data and event logs for machine unit {sensor.id}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-4">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Status</p>
              <p className="text-lg font-bold text-foreground flex items-center gap-2">
                {sensor.status === 'Active' ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <AlertTriangle className="w-4 h-4 text-rose-500" />}
                {sensor.status}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Total Events</p>
              <p className="text-lg font-bold text-foreground">{history.length}</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/30 border border-border/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Last Update</p>
              <p className="text-lg font-bold text-foreground">{history[0]?.date || 'N/A'}</p>
            </div>
          </div>

          <div className="rounded-xl border border-border overflow-hidden bg-background/50">
            <ScrollArea className="h-[300px]">
              <Table>
                <TableHeader className="bg-secondary/50 sticky top-0 z-10">
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="w-[120px] text-muted-foreground font-semibold">Date</TableHead>
                    <TableHead className="text-muted-foreground font-semibold">Event</TableHead>
                    <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
                    <TableHead className="text-muted-foreground font-semibold">Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((entry) => (
                    <TableRow key={entry.id} className="border-border hover:bg-secondary/20 transition-colors">
                      <TableCell className="font-medium text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        {entry.date}
                      </TableCell>
                      <TableCell className="text-foreground font-medium">{entry.event}</TableCell>
                      <TableCell>{getStatusBadge(entry.status)}</TableCell>
                      <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">{entry.details}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
