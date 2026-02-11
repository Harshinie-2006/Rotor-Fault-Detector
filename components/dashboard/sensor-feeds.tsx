'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Activity, Radio, Zap } from 'lucide-react'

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
      <h2 className="text-xl font-semibold text-foreground">Live Sensor Feeds</h2>

      <div className="grid grid-cols-1 gap-6">
        {/* Vibration Chart */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent" />
              Vibration (X/Y/Z Axis)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={vibrationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2e38" />
                  <XAxis dataKey="time" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1e28',
                      border: '1px solid #2a2e38',
                      borderRadius: '4px',
                    }}
                    labelStyle={{ color: '#f3f4f6' }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="x"
                    stroke="#10b981"
                    name="X Axis"
                    dot={false}
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="y"
                    stroke="#06b6d4"
                    name="Y Axis"
                    dot={false}
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="z"
                    stroke="#8b5cf6"
                    name="Z Axis"
                    dot={false}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Acoustic Frequency Chart */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Radio className="w-5 h-5 text-accent" />
              Acoustic Frequency (dB)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={acousticData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2e38" />
                  <XAxis dataKey="time" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1e28',
                      border: '1px solid #2a2e38',
                      borderRadius: '4px',
                    }}
                    labelStyle={{ color: '#f3f4f6' }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="db"
                    stroke="#10b981"
                    name="dB Level"
                    dot={false}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Proximity Sensor Chart */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              Proximity/Gap Sensor (mm displacement)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={proximityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2e38" />
                  <XAxis dataKey="time" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1a1e28',
                      border: '1px solid #2a2e38',
                      borderRadius: '4px',
                    }}
                    labelStyle={{ color: '#f3f4f6' }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="mm"
                    stroke="#10b981"
                    name="Displacement"
                    dot={false}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
