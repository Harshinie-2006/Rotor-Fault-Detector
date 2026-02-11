'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/dashboard/header'
import HeroKPIs from '@/components/dashboard/hero-kpis'
import SensorFeeds from '@/components/dashboard/sensor-feeds'
import SensorLifecycleTable from '@/components/dashboard/sensor-lifecycle-table'
import DiagnosticLog from '@/components/dashboard/diagnostic-log'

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

  return (
    <div className="min-h-screen bg-background">
      <Header isOnline={isOnline} />

      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <p className="text-muted-foreground">Loading sensor data...</p>
          </div>
        ) : sensorData ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <HeroKPIs
                healthScore={sensorData.health_score}
                faultType={sensorData.fault_type}
                confidence={sensorData.confidence}
                daysToMaintenance={sensorData.days_to_maintenance}
              />

              <SensorFeeds data={sensorData} />

              <SensorLifecycleTable />
            </div>

            <div className="lg:col-span-1">
              <DiagnosticLog />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-96">
            <p className="text-destructive">Failed to load sensor data</p>
          </div>
        )}
      </main>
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
