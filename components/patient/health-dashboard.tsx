"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Heart, Activity, Thermometer, Scale, Plus } from "lucide-react"
import type { HealthMetric } from "@/types/patient"

const mockHealthMetrics: HealthMetric[] = [
  { id: "1", type: "blood_pressure", value: "120/80", unit: "mmHg", date: "2024-01-15", notes: "Normal reading" },
  { id: "2", type: "weight", value: "70", unit: "kg", date: "2024-01-14" },
  { id: "3", type: "heart_rate", value: "72", unit: "bpm", date: "2024-01-13" },
  { id: "4", type: "temperature", value: "36.5", unit: "°C", date: "2024-01-12" },
]

export function HealthDashboard() {
  const [metrics, setMetrics] = useState<HealthMetric[]>(mockHealthMetrics)

  const getMetricIcon = (type: string) => {
    switch (type) {
      case "blood_pressure":
        return <Heart className="h-4 w-4" />
      case "heart_rate":
        return <Activity className="h-4 w-4" />
      case "temperature":
        return <Thermometer className="h-4 w-4" />
      case "weight":
        return <Scale className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getMetricColor = (type: string, value: string) => {
    // Simple health status logic
    switch (type) {
      case "blood_pressure":
        const [systolic] = value.split("/").map(Number)
        return systolic > 140 ? "destructive" : systolic < 90 ? "secondary" : "default"
      case "heart_rate":
        const hr = Number(value)
        return hr > 100 ? "destructive" : hr < 60 ? "secondary" : "default"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">Health Dashboard</h2>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          Add Metric
        </Button>
      </div>

      {/* Health Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Blood Pressure</CardTitle>
            <Heart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">120/80</div>
            <p className="text-xs text-muted-foreground">mmHg - Normal</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Heart Rate</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">72</div>
            <p className="text-xs text-muted-foreground">bpm - Normal</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Weight</CardTitle>
            <Scale className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">70</div>
            <p className="text-xs text-muted-foreground">kg - Stable</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">36.5</div>
            <p className="text-xs text-muted-foreground">°C - Normal</p>
          </CardContent>
        </Card>
      </div>

      {/* Health Goals */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Health Goals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Daily Steps</span>
              <span className="text-sm text-muted-foreground">7,500 / 10,000</span>
            </div>
            <Progress value={75} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Water Intake</span>
              <span className="text-sm text-muted-foreground">6 / 8 glasses</span>
            </div>
            <Progress value={75} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Sleep Hours</span>
              <span className="text-sm text-muted-foreground">7.5 / 8 hours</span>
            </div>
            <Progress value={94} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Recent Metrics */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Recent Health Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {metrics.map((metric) => (
              <div key={metric.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div className="flex items-center gap-3">
                  {getMetricIcon(metric.type)}
                  <div>
                    <p className="font-medium text-foreground capitalize">{metric.type.replace("_", " ")}</p>
                    <p className="text-sm text-muted-foreground">{metric.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={getMetricColor(metric.type, metric.value) as any}>
                    {metric.value} {metric.unit}
                  </Badge>
                  {metric.notes && <p className="text-xs text-muted-foreground mt-1">{metric.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
