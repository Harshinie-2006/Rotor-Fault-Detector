import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Activity, TrendingUp, AlertTriangle, Calendar } from 'lucide-react'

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
    if (fault === 'Normal') return 'text-accent'
    return 'text-destructive'
  }

  const getHealthGradient = (score: number) => {
    if (score >= 80) return 'text-accent'
    if (score >= 60) return 'text-yellow-500'
    return 'text-destructive'
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Overall Health Score */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Overall Health Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-4">
            <div className={`text-4xl font-bold ${getHealthGradient(healthScore)}`}>
              {healthScore}%
            </div>
            <Progress value={healthScore} className="mt-4 h-2 bg-secondary" />
            <p className="text-xs text-muted-foreground mt-2">
              {healthScore >= 80 ? 'Excellent' : healthScore >= 60 ? 'Good' : 'Critical'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Fault Type Predicted */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Fault Type Predicted
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-4">
            <div className={`text-2xl font-bold ${getFaultColor(faultType)}`}>{faultType}</div>
            <p className="text-xs text-muted-foreground mt-3">Current rotor status</p>
          </div>
        </CardContent>
      </Card>

      {/* AI Confidence */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            AI Confidence
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-4">
            <div className="text-3xl font-bold text-accent">{confidence.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-3">Model accuracy</p>
          </div>
        </CardContent>
      </Card>

      {/* Next Maintenance */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Next Maintenance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-4">
            <div className="text-3xl font-bold text-foreground">{daysToMaintenance}</div>
            <p className="text-xs text-muted-foreground mt-3">days remaining</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
