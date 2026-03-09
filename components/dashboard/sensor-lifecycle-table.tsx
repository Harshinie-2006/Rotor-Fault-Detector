'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, ShoppingCart, CheckCircle, AlertCircle, History, ExternalLink } from 'lucide-react'
import SensorHistoryModal from './sensor-history-modal'

export interface Sensor {
  id: string
  name: string
  status: 'Active' | 'Faulty'
  lastReplacement: string
  healthScore: number
}

interface SensorLifecycleTableProps {
  sensors: Sensor[]
  onAddMachine: () => void
}

export default function SensorLifecycleTable({ sensors, onAddMachine }: SensorLifecycleTableProps) {
  const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(null)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  const handleViewHistory = (sensor: Sensor) => {
    setSelectedSensor(sensor)
    setIsHistoryOpen(true)
  }

  return (
    <>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm overflow-hidden shadow-xl rounded-2xl">
        <CardHeader className="border-b border-border/50 bg-secondary/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/20 rounded-lg">
                <History className="w-5 h-5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-lg font-bold">Machine Component Health</CardTitle>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest mt-0.5">{sensors.length} Units Active</p>
              </div>
            </div>

            <Button
              onClick={onAddMachine}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-xl h-10 px-4 group shadow-lg shadow-accent/20"
            >
              <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" />
              Add Machine
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-secondary/20">
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-semibold px-6 py-4 uppercase text-[10px] tracking-widest">Component</TableHead>
                  <TableHead className="text-muted-foreground font-semibold px-6 uppercase text-[10px] tracking-widest">Status</TableHead>
                  <TableHead className="text-muted-foreground font-semibold px-6 uppercase text-[10px] tracking-widest">Last Service</TableHead>
                  <TableHead className="text-muted-foreground font-semibold px-6 text-right uppercase text-[10px] tracking-widest">Health</TableHead>
                  <TableHead className="text-muted-foreground font-semibold px-6 text-right uppercase text-[10px] tracking-widest">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sensors.map((sensor) => (
                  <TableRow
                    key={sensor.id}
                    className="border-border hover:bg-secondary/30 transition-all cursor-pointer group"
                    onClick={() => handleViewHistory(sensor)}
                  >
                    <TableCell className="font-semibold text-foreground px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-2.5 h-2.5 rounded-full ${sensor.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]' : 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.6)]'}`} />
                        {sensor.name}
                      </div>
                    </TableCell>
                    <TableCell className="px-6">
                      <Badge
                        variant="outline"
                        className={`font-bold text-[10px] uppercase tracking-tighter flex items-center gap-2 w-fit px-3 py-1 rounded-md ${sensor.status === 'Active'
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                          }`}
                      >
                        {sensor.status === 'Active' ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        {sensor.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground px-6 text-sm font-medium">{sensor.lastReplacement}</TableCell>
                    <TableCell className="text-right px-6">
                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          className={`font-black text-lg tracking-tight ${sensor.healthScore >= 80
                            ? 'text-emerald-500'
                            : sensor.healthScore >= 60
                              ? 'text-amber-500'
                              : 'text-rose-500'
                            }`}
                        >
                          {sensor.healthScore}%
                        </span>
                        <div className="w-24 h-1.5 bg-secondary/50 rounded-full overflow-hidden border border-border/20">
                          <div
                            className={`h-full rounded-full transition-all duration-1000 ${sensor.healthScore >= 80 ? 'bg-emerald-500' : sensor.healthScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                            style={{ width: `${sensor.healthScore}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right px-6">
                      <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-10 w-10 p-0 hover:bg-accent/10 hover:text-accent rounded-xl text-muted-foreground group/btn"
                          onClick={() => handleViewHistory(sensor)}
                        >
                          <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                          <span className="sr-only">View Details</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className={`gap-2 h-10 px-4 rounded-xl border-border/50 font-bold transition-all ${sensor.status === 'Active' && sensor.healthScore > 60 ? 'opacity-30 grayscale hover:opacity-100 hover:grayscale-0' : 'border-accent/30 text-accent bg-accent/5 hover:bg-accent/10'}`}
                          disabled={sensor.status === 'Active' && sensor.healthScore > 60}
                        >
                          <ShoppingCart className="w-4 h-4" />
                          Recalibrate
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <SensorHistoryModal
        sensor={selectedSensor}
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
      />
    </>
  )
}


