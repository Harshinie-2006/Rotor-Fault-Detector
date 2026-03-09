'use client'

import { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Plus, Server, Activity, Calendar } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface AddMachineModalProps {
    isOpen: boolean
    onClose: () => void
    onAdd: (machine: any) => void
}

export default function AddMachineModal({ isOpen, onClose, onAdd }: AddMachineModalProps) {
    const [name, setName] = useState('')
    const [type, setType] = useState('Vibration')
    const [location, setLocation] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onAdd({
            id: Math.random().toString(36).substr(2, 9),
            name,
            type,
            location,
            status: 'Active',
            healthScore: 100,
            lastReplacement: new Date().toISOString().split('T')[0],
        })
        setName('')
        setLocation('')
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] bg-card border-border sm:rounded-3xl shadow-2xl">
                <DialogHeader>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-accent/20 rounded-xl">
                            <Plus className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                            <DialogTitle className="text-xl font-bold text-foreground">Add New Machine</DialogTitle>
                            <DialogDescription className="text-muted-foreground">
                                Provision a new sensor unit to the monitoring grid.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                    <div className="space-y-2">
                        <Label htmlFor="m-name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Component Name</Label>
                        <div className="relative">
                            <Input
                                id="m-name"
                                placeholder="e.g. Turbine Alpha Sensor"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="bg-secondary/30 border-border/50 h-11 rounded-xl pl-10"
                                required
                            />
                            <Server className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="m-type" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Sensor Category</Label>
                        <Select value={type} onValueChange={setType}>
                            <SelectTrigger className="bg-secondary/30 border-border/50 h-11 rounded-xl">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent className="bg-card border-border">
                                <SelectItem value="Vibration">Vibration Sensor</SelectItem>
                                <SelectItem value="Acoustic">Acoustic Monitor</SelectItem>
                                <SelectItem value="Proximity">Proximity Probe</SelectItem>
                                <SelectItem value="Temperature">Thermal Stream</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="m-loc" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Installation Node</Label>
                        <div className="relative">
                            <Input
                                id="m-loc"
                                placeholder="e.g. Section B, Row 4"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="bg-secondary/30 border-border/50 h-11 rounded-xl pl-10"
                                required
                            />
                            <Activity className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                        </div>
                    </div>

                    <DialogFooter className="pt-4 gap-2">
                        <Button type="button" variant="outline" onClick={onClose} className="rounded-xl font-bold h-11 px-6 border-border/50 border-2">
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-bold h-11 px-6 flex-1 shadow-lg shadow-accent/20">
                            Register Machine
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
