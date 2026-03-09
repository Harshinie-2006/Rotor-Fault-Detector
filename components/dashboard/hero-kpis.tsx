import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Activity, TrendingUp, AlertTriangle, Calendar, ShieldCheck, Gauge } from 'lucide-react'

interface HeroKPIsProps {
  healthScore: number
  faultType: string
  confidence: number
  daysToMaintenance: number
}

export default function HeroKPIs({
  healthScore,
  faultType,
  confidence,
  daysToMaintenance,
}: HeroKPIsProps) {
  const getFaultColor = (fault: string) => {
    if (fault === 'Normal') return 'text-emerald-500'
    return 'text-rose-500'
  }

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500'
    if (score >= 60) return 'text-amber-500'
    return 'text-rose-500'
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Overall Health Score */}
      <Card className="bg-card/40 border-border/50 backdrop-blur-md shadow-lg overflow-hidden relative group transition-all hover:shadow-emerald-500/10 hover:border-emerald-500/20 rounded-2xl">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <Activity size={48} className="text-emerald-500" />
        </div>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <Activity className="w-4 h-4 text-emerald-500" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Overall Health</span>
          </div>
          <div className="flex flex-col">
            <div className={`text-4xl font-black ${getHealthColor(healthScore)} tracking-tight`}>
              {healthScore}%
            </div>
            <div className="w-full mt-4 h-2 bg-secondary/50 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${healthScore >= 80 ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)]' : healthScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`}
                style={{ width: `${healthScore}%` }}
              />
            </div>
            <p className="text-xs font-medium text-muted-foreground mt-3 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Status: {healthScore >= 80 ? 'Stable' : healthScore >= 60 ? 'Warning' : 'Critical'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Fault Type Predicted */}
      <Card className="bg-card/40 border-border/50 backdrop-blur-md shadow-lg overflow-hidden relative group transition-all hover:shadow-rose-500/10 hover:border-rose-500/20 rounded-2xl">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <AlertTriangle size={48} className={faultType === 'Normal' ? 'text-emerald-500' : 'text-rose-500'} />
        </div>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className={`p-2 rounded-lg ${faultType === 'Normal' ? 'bg-emerald-500/10' : 'bg-rose-500/10'}`}>
              <AlertTriangle className={`w-4 h-4 ${faultType === 'Normal' ? 'text-emerald-500' : 'text-rose-500'}`} />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Fault Prediction</span>
          </div>
          <div className="flex flex-col">
            <div className={`text-3xl font-black ${getFaultColor(faultType)} tracking-tight`}>
              {faultType}
            </div>
            <div className="mt-5 flex items-center gap-2">
              <Badge className={faultType === 'Normal' ? 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20' : 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20'}>
                Real-time Analysis
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Confidence */}
      <Card className="bg-card/40 border-border/50 backdrop-blur-md shadow-lg overflow-hidden relative group transition-all hover:shadow-blue-500/10 hover:border-blue-500/20 rounded-2xl">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <Gauge size={48} className="text-blue-500" />
        </div>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">AI Confidence</span>
          </div>
          <div className="flex flex-col">
            <div className="text-4xl font-black text-blue-500 tracking-tight">
              {confidence.toFixed(1)}%
            </div>
            <p className="text-xs font-medium text-muted-foreground mt-6">
              Processing 12 sensor streams
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Next Maintenance */}
      <Card className="bg-card/40 border-border/50 backdrop-blur-md shadow-lg overflow-hidden relative group transition-all hover:shadow-amber-500/10 hover:border-amber-500/20 rounded-2xl">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <Calendar size={48} className="text-amber-500" />
        </div>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-amber-500/10">
              <Calendar className="w-4 h-4 text-amber-500" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Maintenance</span>
          </div>
          <div className="flex flex-col">
            <div className="text-4xl font-black text-foreground tracking-tight flex items-baseline gap-2">
              {daysToMaintenance}
              <span className="text-sm font-bold text-muted-foreground">DAYS</span>
            </div>
            <p className="text-xs font-medium text-muted-foreground mt-6">
              Scheduled window: March 21
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

