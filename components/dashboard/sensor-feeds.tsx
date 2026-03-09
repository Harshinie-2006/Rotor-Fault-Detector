'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Activity, Radio, Zap, LineChart as ChartIcon } from 'lucide-react'

interface SensorData {
  vibration_x: number[]
  vibration_y: number[]
  vibration_z: number[]
  acoustic_db: number[]
  proximity_mm: number[]
  timestamps: string[]
}

interface SensorFeedsProps {
  data: SensorData
}

export default function SensorFeeds({ data }: SensorFeedsProps) {
  // Prepare chart data
  const vibrationData = data.timestamps.map((timestamp, i) => ({
    time: timestamp,
    x: parseFloat(data.vibration_x[i].toFixed(2)),
    y: parseFloat(data.vibration_y[i].toFixed(2)),
    z: parseFloat(data.vibration_z[i].toFixed(2)),
  }))

  const acousticData = data.timestamps.map((timestamp, i) => ({
    time: timestamp,
    db: parseFloat(data.acoustic_db[i].toFixed(2)),
  }))

  const proximityData = data.timestamps.map((timestamp, i) => ({
    time: timestamp,
    mm: parseFloat(data.proximity_mm[i].toFixed(2)),
  }))

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 px-2">
        <ChartIcon className="w-5 h-5 text-accent" />
        <h2 className="text-xl font-bold text-foreground tracking-tight">Live Analytics Stream</h2>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Vibration Chart */}
        <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-xl rounded-2xl overflow-hidden">
          <CardHeader className="pb-3 border-b border-border/50 bg-secondary/10">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-500" />
              Dynamic Vibration Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={vibrationData}>
                  <defs>
                    <linearGradient id="vibrationX" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2e38" vertical={false} />
                  <XAxis dataKey="time" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(26, 30, 40, 0.9)',
                      border: '1px solid rgba(42, 46, 56, 1)',
                      borderRadius: '12px',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                    labelStyle={{ color: '#9ca3af', fontWeight: 'bold', marginBottom: '4px' }}
                  />
                  <Legend iconType="circle" />
                  <Line
                    type="monotone"
                    dataKey="x"
                    stroke="#10b981"
                    name="X Axis"
                    dot={false}
                    strokeWidth={3}
                    animationDuration={1000}
                  />
                  <Line
                    type="monotone"
                    dataKey="y"
                    stroke="#06b6d4"
                    name="Y Axis"
                    dot={false}
                    strokeWidth={3}
                    animationDuration={1500}
                  />
                  <Line
                    type="monotone"
                    dataKey="z"
                    stroke="#8b5cf6"
                    name="Z Axis"
                    dot={false}
                    strokeWidth={3}
                    animationDuration={2000}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Acoustic Frequency Chart */}
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-xl rounded-2xl overflow-hidden">
            <CardHeader className="pb-3 border-b border-border/50 bg-secondary/10">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Radio className="w-5 h-5 text-blue-500" />
                Acoustic Spectrum (dB)
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={acousticData}>
                    <defs>
                      <linearGradient id="colorDb" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2e38" vertical={false} />
                    <XAxis dataKey="time" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 30, 40, 0.9)',
                        border: '1px solid rgba(42, 46, 56, 1)',
                        borderRadius: '12px',
                        backdropFilter: 'blur(8px)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="db"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorDb)"
                      name="dB Level"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Proximity Sensor Chart */}
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-xl rounded-2xl overflow-hidden">
            <CardHeader className="pb-3 border-b border-border/50 bg-secondary/10">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                Proximity Variance (mm)
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={proximityData}>
                    <defs>
                      <linearGradient id="colorMm" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2e38" vertical={false} />
                    <XAxis dataKey="time" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(26, 30, 40, 0.9)',
                        border: '1px solid rgba(42, 46, 56, 1)',
                        borderRadius: '12px',
                        backdropFilter: 'blur(8px)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="mm"
                      stroke="#f59e0b"
                      fillOpacity={1}
                      fill="url(#colorMm)"
                      name="Displacement"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

