"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Maximize2, TrendingUp } from "lucide-react"

// Dynamically import Plotly to avoid SSR issues
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false })

interface ChartData {
  x: number[]
  y: number[]
  type?: any
  mode?: string
  name?: string
  line?: any
  marker?: any
}

interface InteractiveChartProps {
  title: string
  data: ChartData[]
  layout?: any
  config?: any
  icon?: React.ReactNode
  subtitle?: string
  onExport?: () => void
}

export function InteractiveChart({ 
  title, 
  data, 
  layout = {}, 
  config = {}, 
  icon,
  subtitle,
  onExport 
}: InteractiveChartProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const defaultLayout = {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: {
      color: 'rgba(255,255,255,0.8)',
      family: 'Inter, system-ui, sans-serif'
    },
    xaxis: {
      gridcolor: 'rgba(255,255,255,0.1)',
      zerolinecolor: 'rgba(255,255,255,0.2)',
      color: 'rgba(255,255,255,0.6)'
    },
    yaxis: {
      gridcolor: 'rgba(255,255,255,0.1)',
      zerolinecolor: 'rgba(255,255,255,0.2)',
      color: 'rgba(255,255,255,0.6)'
    },
    margin: { t: 20, r: 20, b: 40, l: 60 },
    ...layout
  }

  const defaultConfig = {
    displayModeBar: true,
    modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d'],
    displaylogo: false,
    responsive: true,
    ...config
  }

  if (!isClient) {
    return (
      <Card className="glass-card border-white/20 shadow-2xl rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-bold text-white flex items-center gap-3">
              {icon && (
                <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500">
                  {icon}
                </div>
              )}
              {title}
            </CardTitle>
          </div>
          {subtitle && (
            <p className="text-sm text-white/70">{subtitle}</p>
          )}
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-card border-white/20 shadow-2xl rounded-2xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-white flex items-center gap-3">
            {icon && (
              <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500">
                {icon}
              </div>
            )}
            {title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
              İnteraktif
            </Badge>
            {onExport && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onExport}
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        {subtitle && (
          <p className="text-sm text-white/70">{subtitle}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="h-96">
          <Plot
            data={data}
            layout={defaultLayout}
            config={defaultConfig}
            style={{ width: '100%', height: '100%' }}
            useResizeHandler={true}
          />
        </div>
      </CardContent>
    </Card>
  )
}

// Light curve chart component
export function LightCurveChart({ data }: { data: { time: number[], flux: number[] } }) {
  const chartData = [{
    x: data.time,
    y: data.flux,
    type: 'scatter',
    mode: 'lines',
    name: 'Işık Eğrisi',
    line: {
      color: 'rgba(139, 92, 246, 0.8)',
      width: 2
    }
  }]

  const layout = {
    title: '',
    xaxis: { title: 'Zaman (gün)' },
    yaxis: { title: 'Normalize Akı' }
  }

  return (
    <InteractiveChart
      title="Işık Eğrisi"
      subtitle="Zaman serisi veri görselleştirmesi"
      data={chartData}
      layout={layout}
      icon={<TrendingUp className="h-5 w-5 text-white" />}
    />
  )
}

// Training metrics chart
export function TrainingMetricsChart({ 
  accuracy, 
  loss 
}: { 
  accuracy: number[], 
  loss: number[] 
}) {
  const epochs = Array.from({ length: accuracy.length }, (_, i) => i + 1)
  
  const chartData = [
    {
      x: epochs,
      y: accuracy,
      type: 'scatter',
      mode: 'lines+markers',
      name: 'Doğruluk',
      line: { color: 'rgba(34, 197, 94, 0.8)' },
      marker: { color: 'rgba(34, 197, 94, 1)' }
    },
    {
      x: epochs,
      y: loss,
      type: 'scatter',
      mode: 'lines+markers',
      name: 'Kayıp',
      yaxis: 'y2',
      line: { color: 'rgba(239, 68, 68, 0.8)' },
      marker: { color: 'rgba(239, 68, 68, 1)' }
    }
  ]

  const layout = {
    title: '',
    xaxis: { title: 'Epoch' },
    yaxis: { 
      title: 'Doğruluk',
      side: 'left'
    },
    yaxis2: {
      title: 'Kayıp',
      side: 'right',
      overlaying: 'y'
    }
  }

  return (
    <InteractiveChart
      title="Eğitim Metrikleri"
      subtitle="Model performans takibi"
      data={chartData}
      layout={layout}
      icon={<TrendingUp className="h-5 w-5 text-white" />}
    />
  )
}