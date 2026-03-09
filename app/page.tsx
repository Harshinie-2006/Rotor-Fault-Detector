'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/dashboard/header'
import HeroKPIs from '@/components/dashboard/hero-kpis'
import SensorFeeds from '@/components/dashboard/sensor-feeds'
import SensorLifecycleTable, { Sensor } from '@/components/dashboard/sensor-lifecycle-table'
import DiagnosticLog from '@/components/dashboard/diagnostic-log'
import { Badge } from '@/components/ui/badge'
import { Cpu, Database, Activity, Server } from 'lucide-react'
import AuthForm from '@/components/auth/auth-form'
import AddMachineModal from '@/components/dashboard/add-machine-modal'
import { Button } from '@/components/ui/button'

interface SensorData {
  vibration_x: number[]
  vibration_y: number[]
  vibration_z: number[]
  acoustic_db: number[]
  proximity_mm: number[]
  timestamps: string[]
  health_score: number
  fault_type: string
  confidence: number
  days_to_maintenance: number
}

export default function Dashboard() {
  const [sensorData, setSensorData] = useState<SensorData | null>(null)
  const [isOnline, setIsOnline] = useState(true)
  const [loading, setLoading] = useState(true)

  // New State for Auth and Machines
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAddMachineOpen, setIsAddMachineOpen] = useState(false)
  const [machines, setMachines] = useState<Sensor[]>([
    { id: '1', name: 'Vibration Sensor X', status: 'Active', lastReplacement: '2024-11-15', healthScore: 92 },
    { id: '2', name: 'Vibration Sensor Y', status: 'Active', lastReplacement: '2024-11-15', healthScore: 88 },
    { id: '3', name: 'Vibration Sensor Z', status: 'Active', lastReplacement: '2024-11-15', healthScore: 85 },
    { id: '4', name: 'Acoustic Sensor A1', status: 'Active', lastReplacement: '2024-10-20', healthScore: 78 },
    { id: '5', name: 'Proximity Sensor P1', status: 'Faulty', lastReplacement: '2023-08-10', healthScore: 35 },
  ])

  useEffect(() => {
    let isMounted = true

    const fetchData = async () => {
      if (!isMounted) return

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
        console.log('[v0] Fetching from:', apiUrl)

        const response = await fetch(`${apiUrl}/get-latest`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!isMounted) return

        if (response.ok) {
          const data = await response.json()
          setSensorData(data)
          setIsOnline(true)
          console.log('[v0] Data received successfully')
        } else {
          console.log('[v0] API returned status:', response.status)
          setIsOnline(false)
          setSensorData(generateMockData())
        }
      } catch (error) {
        if (isMounted) {
          console.error('[v0] Failed to fetch sensor data:', error)
          setIsOnline(false)
          setSensorData(generateMockData())
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    // Initial fetch
    fetchData()

    // Set up interval for subsequent refreshes
    const refreshInterval = parseInt(process.env.NEXT_PUBLIC_REFRESH_INTERVAL || '5000', 10)
    const interval = setInterval(fetchData, refreshInterval)

    return () => {
      isMounted = false
      clearInterval(interval)
    }
  }, [])

  const handleAddMachine = (newMachine: Sensor) => {
    setMachines((prev) => [...prev, newMachine])
  }

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  if (!isLoggedIn) {
    return <AuthForm onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 lowercase-headings overflow-x-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-grid opacity-[0.03] dark:opacity-[0.05]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 dark:bg-accent/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[120px] animate-pulse" />
      </div>

      <Header isOnline={isOnline} />

      <main className="container mx-auto px-6 py-10 relative z-10">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-tighter">
                V3.2 Engine Active
              </Badge>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                <Database size={10} />
                Live Dataset: Rotor_0041
              </div>
            </div>
            <h2 className="text-4xl font-black tracking-tighter text-foreground">Operational <span className="text-accent underline decoration-accent/30 decoration-4 underline-offset-8">Intelligence</span></h2>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setIsLoggedIn(false)}
              className="border-border/50 hover:bg-rose-500/10 hover:text-rose-500 font-bold rounded-xl"
            >
              Logout
            </Button>
            <div className="p-3 bg-secondary/20 rounded-2xl border border-border/50 backdrop-blur-sm">
              <Cpu className="text-accent" size={20} />
            </div>
            <div className="p-3 bg-secondary/20 rounded-2xl border border-border/50 backdrop-blur-sm">
              <Activity className="text-blue-500" size={20} />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
            <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest animate-pulse">Initializing Data Streams...</p>
          </div>
        ) : sensorData ? (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3 space-y-10">
              <HeroKPIs
                healthScore={sensorData.health_score}
                faultType={sensorData.fault_type}
                confidence={sensorData.confidence}
                daysToMaintenance={sensorData.days_to_maintenance}
              />

              <SensorFeeds data={sensorData} />

              <div className="pt-4">
                <SensorLifecycleTable
                  sensors={machines}
                  onAddMachine={() => setIsAddMachineOpen(true)}
                />
              </div>
            </div>

            <div className="xl:col-span-1">
              <div className="sticky top-24">
                <DiagnosticLog />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-96">
            <p className="text-rose-500 font-bold">CRITICAL ERROR: DATA FEED DISCONNECTED</p>
          </div>
        )}
      </main>

      <AddMachineModal
        isOpen={isAddMachineOpen}
        onClose={() => setIsAddMachineOpen(false)}
        onAdd={handleAddMachine}
      />

      <footer className="border-t border-border/30 mt-20 py-10 bg-black/20 relative z-10 backdrop-blur-sm">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-accent/20 rounded-md flex items-center justify-center">
              <Server size={12} className="text-accent" />
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">PredictiveMind.OS Industrial Edition</span>
          </div>
          <p className="text-[10px] text-muted-foreground font-medium">© 2024 Industrial Intelligence Group. All telemetry encrypted.</p>
        </div>
      </footer>
    </div>
  )
}


function generateMockData(): SensorData {
  const timestamps = Array.from({ length: 24 }, (_, i) => `${i}:00`)
  const generateSeries = () => Array.from({ length: 24 }, () => Math.random() * 100)

  return {
    vibration_x: generateSeries(),
    vibration_y: generateSeries(),
    vibration_z: generateSeries(),
    acoustic_db: Array.from({ length: 24 }, () => 70 + Math.random() * 20),
    proximity_mm: Array.from({ length: 24 }, () => 5 + Math.random() * 3),
    timestamps,
    health_score: 85,
    fault_type: 'Normal',
    confidence: 98.4,
    days_to_maintenance: 12,
  }
}

