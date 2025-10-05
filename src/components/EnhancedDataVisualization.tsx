"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  BarChart3, 
  TrendingUp, 
  Activity, 
  Zap, 
  Target,
  Download,
  Maximize2,
  Play,
  Pause
} from "lucide-react"

interface DataPoint {
  time: number
  flux: number
  error?: number
  predicted?: number
  confidence?: number
}

interface ModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1Score: number
  loss: number
}

interface EnhancedDataVisualizationProps {
  lightCurveData: DataPoint[]
  modelMetrics: ModelMetrics
  detectionResults: {
    transitDepth: number
    period: number
    duration: number
    confidence: number
  }[]
  isRealTime?: boolean
}

export function EnhancedDataVisualization({
  lightCurveData,
  modelMetrics,
  detectionResults,
  isRealTime = false
}: EnhancedDataVisualizationProps) {
  const [activeTab, setActiveTab] = useState("lightcurve")
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentDataIndex, setCurrentDataIndex] = useState(0)
  const [displayData, setDisplayData] = useState<DataPoint[]>([])

  useEffect(() => {
    if (isRealTime && isAnimating) {
      const interval = setInterval(() => {
        setCurrentDataIndex(prev => {
          const next = prev + 1
          if (next >= lightCurveData.length) {
            setIsAnimating(false)
            return prev
          }
          setDisplayData(lightCurveData.slice(0, next))
          return next
        })
      }, 50)
      return () => clearInterval(interval)
    } else {
      setDisplayData(lightCurveData)
    }
  }, [isAnimating, isRealTime, lightCurveData, currentDataIndex])

  const toggleAnimation = () => {
    if (!isAnimating) {
      setCurrentDataIndex(0)
      setDisplayData([])
    }
    setIsAnimating(!isAnimating)
  }

  const resetAnimation = () => {
    setIsAnimating(false)
    setCurrentDataIndex(0)
    setDisplayData(lightCurveData)
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Control Panel */}
      <Card className="glass-card border-slate-700/50 card-elevated">
        <CardHeader className="pb-3 sm:pb-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 hover-glow">
                <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-base sm:text-lg text-white">Veri Görselleştirme</CardTitle>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">Gelişmiş analiz ve görselleştirme araçları</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {isRealTime && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleAnimation}
                    className="glass-button text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 focus-ring"
                  >
                    {isAnimating ? (
                      <>
                        <Pause className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">Duraklat</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">Başlat</span>
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={resetAnimation}
                    className="glass-button text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 focus-ring"
                  >
                    <Activity className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Sıfırla</span>
                  </Button>
                </div>
              )}
              
              <Button
                variant="outline"
                size="sm"
                className="glass-button text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 focus-ring"
              >
                <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Dışa Aktar</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="glass-button text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-2 focus-ring"
              >
                <Maximize2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Tam Ekran</span>
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Visualization Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 bg-slate-800/50 border border-slate-700/50 p-1 rounded-xl">
          <TabsTrigger 
            value="lightcurve" 
            className="text-xs sm:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-white transition-all duration-200"
          >
            <Activity className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Light Curve</span>
            <span className="sm:hidden">Curve</span>
          </TabsTrigger>
          <TabsTrigger 
            value="metrics" 
            className="text-xs sm:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500/20 data-[state=active]:to-emerald-500/20 data-[state=active]:text-white transition-all duration-200"
          >
            <Target className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Metrikler</span>
            <span className="sm:hidden">Metrics</span>
          </TabsTrigger>
          <TabsTrigger 
            value="detection" 
            className="text-xs sm:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-red-500/20 data-[state=active]:text-white transition-all duration-200"
          >
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Tespit</span>
            <span className="sm:hidden">Detect</span>
          </TabsTrigger>
          <TabsTrigger 
            value="analysis" 
            className="text-xs sm:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/20 data-[state=active]:to-pink-500/20 data-[state=active]:text-white transition-all duration-200"
          >
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Analiz</span>
            <span className="sm:hidden">Analysis</span>
          </TabsTrigger>
        </TabsList>

        <div className="mt-4 sm:mt-6">
          <TabsContent value="lightcurve" className="space-y-4">
            <LightCurveVisualization data={displayData} isAnimating={isAnimating} />
          </TabsContent>
          
          <TabsContent value="metrics" className="space-y-4">
            <ModelMetricsVisualization metrics={modelMetrics} />
          </TabsContent>
          
          <TabsContent value="detection" className="space-y-4">
            <DetectionResultsVisualization results={detectionResults} />
          </TabsContent>
          
          <TabsContent value="analysis" className="space-y-4">
            <AnalysisVisualization data={displayData} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}

function LightCurveVisualization({ data, isAnimating }: { data: DataPoint[], isAnimating: boolean }) {
  return (
    <Card className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-sm border-blue-700/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-400">
          <Activity className="w-5 h-5" />
          Işık Eğrisi Analizi
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-64 bg-slate-900/50 rounded-lg p-4 overflow-hidden">
          {/* SVG Chart */}
          <svg className="w-full h-full" viewBox="0 0 800 200">
            <defs>
              <linearGradient id="lightCurveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.8)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.1)" />
              </linearGradient>
            </defs>
            
            {/* Grid lines */}
            {[...Array(10)].map((_, i) => (
              <line
                key={i}
                x1={i * 80}
                y1={0}
                x2={i * 80}
                y2={200}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
            ))}
            
            {/* Data line */}
            {data.length > 1 && (
              <path
                d={`M ${data.map((point, i) => 
                  `${(i / data.length) * 800},${200 - (point.flux * 100 + 50)}`
                ).join(' L ')}`}
                fill="none"
                stroke="url(#lightCurveGradient)"
                strokeWidth="2"
                className={isAnimating ? "animate-pulse" : ""}
              />
            )}
            
            {/* Data points */}
            {data.map((point, i) => (
              <circle
                key={i}
                cx={(i / data.length) * 800}
                cy={200 - (point.flux * 100 + 50)}
                r="2"
                fill="rgba(59, 130, 246, 0.8)"
                className="hover:r-4 transition-all duration-200"
              />
            ))}
          </svg>
          
          {/* Real-time indicator */}
          {isAnimating && (
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-red-400">CANLI</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function ModelMetricsVisualization({ metrics }: { metrics: ModelMetrics }) {
  const metricsData = [
    { name: "Doğruluk", value: metrics.accuracy, color: "from-green-500 to-emerald-500", icon: Target },
    { name: "Kesinlik", value: metrics.precision, color: "from-blue-500 to-cyan-500", icon: Zap },
    { name: "Duyarlılık", value: metrics.recall, color: "from-purple-500 to-violet-500", icon: Activity },
    { name: "F1 Skoru", value: metrics.f1Score, color: "from-orange-500 to-amber-500", icon: TrendingUp }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {metricsData.map((metric, index) => (
        <Card key={metric.name} className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm border-slate-700/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${metric.color.replace('to-', 'to-').replace('from-', 'from-')} bg-opacity-20`}>
                  <metric.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{metric.name}</h3>
                  <p className="text-2xl font-bold text-white">{(metric.value * 100).toFixed(1)}%</p>
                </div>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className={`h-2 rounded-full bg-gradient-to-r ${metric.color} transition-all duration-1000 ease-out`}
                style={{ width: `${metric.value * 100}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function DetectionResultsVisualization({ results }: { results: any[] }) {
  return (
    <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm border-purple-700/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-purple-400">
          <Target className="w-5 h-5" />
          Tespit Sonuçları
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {results.map((result, index) => (
            <div key={index} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Transit Derinliği</p>
                  <p className="text-lg font-semibold text-white">{result.transitDepth.toFixed(3)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Periyot</p>
                  <p className="text-lg font-semibold text-white">{result.period.toFixed(2)} gün</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Süre</p>
                  <p className="text-lg font-semibold text-white">{result.duration.toFixed(1)} saat</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Güven</p>
                  <Badge 
                    variant="outline" 
                    className={`${result.confidence > 0.8 ? 'text-green-400 border-green-400/50' : 
                                result.confidence > 0.6 ? 'text-yellow-400 border-yellow-400/50' : 
                                'text-red-400 border-red-400/50'}`}
                  >
                    {(result.confidence * 100).toFixed(1)}%
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function AnalysisVisualization({ data }: { data: DataPoint[] }) {
  const stats = {
    mean: data.reduce((sum, point) => sum + point.flux, 0) / data.length,
    std: Math.sqrt(data.reduce((sum, point) => sum + Math.pow(point.flux - (data.reduce((s, p) => s + p.flux, 0) / data.length), 2), 0) / data.length),
    min: Math.min(...data.map(p => p.flux)),
    max: Math.max(...data.map(p => p.flux))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-gradient-to-br from-orange-900/20 to-red-900/20 backdrop-blur-sm border-orange-700/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-400">
            <BarChart3 className="w-5 h-5" />
            İstatistiksel Analiz
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-400">Ortalama:</span>
              <span className="text-white font-semibold">{stats.mean.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Standart Sapma:</span>
              <span className="text-white font-semibold">{stats.std.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Minimum:</span>
              <span className="text-white font-semibold">{stats.min.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Maksimum:</span>
              <span className="text-white font-semibold">{stats.max.toFixed(4)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-teal-900/20 to-cyan-900/20 backdrop-blur-sm border-teal-700/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-teal-400">
            <Activity className="w-5 h-5" />
            Sinyal Kalitesi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Sinyal/Gürültü Oranı:</span>
              <Badge variant="outline" className="text-teal-400 border-teal-400/50">
                {(stats.mean / stats.std).toFixed(2)} dB
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Veri Kalitesi:</span>
              <Badge variant="outline" className="text-green-400 border-green-400/50">
                Yüksek
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Örnekleme Oranı:</span>
              <span className="text-white font-semibold">{data.length} nokta</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}