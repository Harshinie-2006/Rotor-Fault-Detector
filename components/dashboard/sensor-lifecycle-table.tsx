import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, CheckCircle, AlertCircle } from 'lucide-react'

interface Sensor {
  id: string
  name: string
  status: 'Active' | 'Faulty'
  lastReplacement: string
  healthScore: number
}

const mockSensors: Sensor[] = [
  {
    id: '1',
    name: 'Vibration Sensor X',
    status: 'Active',
    lastReplacement: '2024-11-15',
    healthScore: 92,
  },
  {
    id: '2',
    name: 'Vibration Sensor Y',
    status: 'Active',
    lastReplacement: '2024-11-15',
    healthScore: 88,
  },
  {
    id: '3',
    name: 'Vibration Sensor Z',
    status: 'Active',
    lastReplacement: '2024-11-15',
    healthScore: 85,
  },
  {
    id: '4',
    name: 'Acoustic Sensor A1',
    status: 'Active',
    lastReplacement: '2024-10-20',
    healthScore: 78,
  },
  {
    id: '5',
    name: 'Proximity Sensor P1',
    status: 'Faulty',
    lastReplacement: '2023-08-10',
    healthScore: 35,
  },
  {
    id: '6',
    name: 'Temperature Sensor T1',
    status: 'Active',
    lastReplacement: '2024-09-05',
    healthScore: 81,
  },
]

export default function SensorLifecycleTable() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Sensor Lifecycle</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-secondary/20">
                <TableHead className="text-muted-foreground font-semibold">Sensor Name</TableHead>
                <TableHead className="text-muted-foreground font-semibold">Current Status</TableHead>
                <TableHead className="text-muted-foreground font-semibold">Last Replacement</TableHead>
                <TableHead className="text-muted-foreground font-semibold text-right">Health Score</TableHead>
                <TableHead className="text-muted-foreground font-semibold text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSensors.map((sensor) => (
                <TableRow key={sensor.id} className="border-border hover:bg-secondary/20">
                  <TableCell className="font-medium text-foreground">{sensor.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`flex items-center gap-2 w-fit ${
                        sensor.status === 'Active'
                          ? 'bg-accent/10 text-accent border-accent/30'
                          : 'bg-destructive/10 text-destructive border-destructive/30'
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
                  <TableCell className="text-muted-foreground">{sensor.lastReplacement}</TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`font-semibold ${
                        sensor.healthScore >= 80
                          ? 'text-accent'
                          : sensor.healthScore >= 60
                            ? 'text-yellow-500'
                            : 'text-destructive'
                      }`}
                    >
                      {sensor.healthScore}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2 border-border hover:bg-secondary bg-transparent"
                      disabled={sensor.status === 'Active' && sensor.healthScore > 60}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Order
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
