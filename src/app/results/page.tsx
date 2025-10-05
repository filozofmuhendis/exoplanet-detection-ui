"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  Target, 
  Activity, 
  Download, 
  ArrowLeft, 
  RefreshCw,
  AlertTriangle,
  Brain,
  FileImage
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

// Interfaces
interface PredictionResult {
  id: string
  type: "KOI" | "K2"
  timestamp: number
  model_used: string
  processing_time: number
  predictions: unknown
  filename: string
  dataset_info?: {
    filename: string
    shape: [number, number]
    columns: string[]
  }
  training_results?: {
    best_model: string
    best_accuracy: number
    best_f1_score: number
    all_results: Record<string, {
      accuracy: number
      f1: number
      type: string
      error?: string
    }>
  }
  additional_analysis?: {
    mean_flux: number
    std_flux: number
    data_points: number
    fuzzy_analysis?: {
      flux_variation: number
      transit_depth: number
      fuzzy_score: number
    }
  }
}

interface KOIPredictionResult extends PredictionResult {
  type: "KOI"
  kepid?: string
  mean_flux?: number
  min_flux?: number
  max_flux?: number
  std_flux?: number
  mad_flux?: number
  SAP?: number
  PDCSAP?: number
  predictions: {
    total_predictions: number
    exoplanet_count: number
    confidence_scores: number[]
    model_performance: {
      accuracy: number
      precision: number
      recall: number
      f1_score: number
    }
    dataset_info: {
      filename: string
      shape: [number, number]
      columns: string[]
    }
  }
}

interface K2PredictionResult extends PredictionResult {
  type: "K2"
  predictions: {
    total_predictions: number
    exoplanet_count: number
    confidence_scores: number[]
    model_performance: {
      accuracy: number
      precision: number
      recall: number
      f1_score: number
    }
    dataset_info: {
      filename: string
      shape: [number, number]
      columns: string[]
    }
  }
}

// Mock data generators
const generateMockLightCurveData = () => {
  const data = []
  for (let i = 0; i < 100; i++) {
    const time = i * 0.1
    const flux = 1 + 0.1 * Math.sin(time * 2) + 0.05 * Math.random() - 0.025
    data.push({ time: time.toFixed(2), flux: flux.toFixed(4) })
  }
  return data
}

// Mock KOI specific data
const generateMockKOIData = () => {
  return {
    kepid: "KIC-" + Math.floor(Math.random() * 1000000),
    mean_flux: 1.0 + (Math.random() - 0.5) * 0.1,
    min_flux: 0.95 + Math.random() * 0.05,
    max_flux: 1.05 + Math.random() * 0.05,
    std_flux: Math.random() * 0.01,
    mad_flux: Math.random() * 0.008,
    SAP: Math.random() * 100,
    PDCSAP: Math.random() * 100
  }
}

const mockConfidenceData = [
  { range: "0.0-0.2", count: 12, color: "#ef4444" },
  { range: "0.2-0.4", count: 25, color: "#f97316" },
  { range: "0.4-0.6", count: 45, color: "#eab308" },
  { range: "0.6-0.8", count: 78, color: "#22c55e" },
  { range: "0.8-1.0", count: 60, color: "#10b981" }
]

const mockPerformanceData = [
  { model: "RandomForest", accuracy: 0.92, precision: 0.89, recall: 0.87 },
  { model: "SVM", accuracy: 0.85, precision: 0.82, recall: 0.80 },
  { model: "LSTM", accuracy: 0.88, precision: 0.85, recall: 0.82 }
]

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<PredictionResult[]>([])
  const [selectedResultId, setSelectedResultId] = useState<string>("")
  const [currentResult, setCurrentResult] = useState<PredictionResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"overview" | "detailed" | "analysis" | "export">("overview")
  const [exportingChart, setExportingChart] = useState<string | null>(null)

  // Chart refs
  const lightCurveRef = useRef<HTMLDivElement>(null)
  const confidenceRef = useRef<HTMLDivElement>(null)
  const performanceRef = useRef<HTMLDivElement>(null)

  // Load results from localStorage
  const loadResults = () => {
    setIsLoading(true)
    try {
      const savedResults = localStorage.getItem("prediction-results")
      if (savedResults) {
        const parsedResults: PredictionResult[] = JSON.parse(savedResults)
        setResults(parsedResults)
        
        if (parsedResults.length > 0 && !selectedResultId) {
          const latestResult = parsedResults[parsedResults.length - 1]
          setSelectedResultId(latestResult.id)
          setCurrentResult(latestResult)
        }
      }
    } catch (error) {
      console.error("Error loading results:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadResults()
  }, [selectedResultId])

  // Generate mock KOI data if needed
  useEffect(() => {
    if (currentResult?.type === "KOI" && !(currentResult as KOIPredictionResult).kepid) {
      const mockKOIData = generateMockKOIData()
      const updatedResult = { ...currentResult, ...mockKOIData } as KOIPredictionResult
      setCurrentResult(updatedResult)
    }
  }, [currentResult])

  const handleResultSelection = (resultId: string) => {
    const result = results.find(r => r.id === resultId)
    if (result) {
      setSelectedResultId(resultId)
      setCurrentResult(result)
    }
  }

  const refreshResults = () => {
    loadResults()
  }

  // Export functions
  const exportChartAsPNG = async (chartRef: React.RefObject<HTMLDivElement>, filename: string) => {
    if (!chartRef.current) return
    
    setExportingChart(filename)
    try {
      // Mock export functionality
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log(`Exporting ${filename} as PNG`)
    } catch (error) {
      console.error("Export error:", error)
    } finally {
      setExportingChart(null)
    }
  }

  const exportResults = () => {
    if (!currentResult) return
    
    const dataStr = JSON.stringify(currentResult, null, 2)
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr)
    
    const exportFileDefaultName = `exoplanet-results-${currentResult.type}-${new Date().toISOString().split("T")[0]}.json`
    
    const linkElement = document.createElement("a")
      linkElement.setAttribute("href", dataUri)
      linkElement.setAttribute("download", exportFileDefaultName)
    linkElement.click()
  }

  // Calculate stats
  const predictions = currentResult?.predictions as {
    total_predictions?: number;
    exoplanet_count?: number;
    confidence_scores?: number[];
    model_performance?: {
      accuracy?: number;
      precision?: number;
      recall?: number;
      f1_score?: number;
    };
    dataset_info?: {
      total_samples?: number;
      features?: number;
      exoplanet_samples?: number;
      non_exoplanet_samples?: number;
      filename?: string;
      shape?: [number, number];
      columns?: string[];
    };
  } | undefined;
  
  const stats = currentResult ? {
    totalPredictions: predictions?.total_predictions || 0,
    exoplanetCount: predictions?.exoplanet_count || 0,
    confidence: (predictions?.confidence_scores?.reduce((a: number, b: number) => a + b, 0) || 0) / (predictions?.confidence_scores?.length || 1) * 100,
    modelUsed: currentResult.model_used || "RandomForest",
    datasetType: currentResult.type as "KOI" | "K2" | "N/A",
    detectionStatus: (predictions?.exoplanet_count || 0) > 0 ? "Exoplanet Tespit Edildi" : "Exoplanet Tespit Edilmedi",
    processingTime: currentResult.processing_time || 0
  } : {
    totalPredictions: 0,
    exoplanetCount: 0,
    confidence: 0,
    modelUsed: "N/A",
    datasetType: "N/A" as const,
    detectionStatus: "Veri Yok",
    processingTime: 0
  }

  const lightCurveData = generateMockLightCurveData()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-white text-lg">Sonuçlar yükleniyor...</p>
        </div>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Sonuç Bulunamadı</h2>
          <p className="text-slate-400 mb-6">Henüz analiz edilmiş veri bulunmuyor.</p>
          <Button onClick={() => router.push("/upload")} className="glass-button">
            Veri Yükle
          </Button>
        </div>
      </div>
    )
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Result Selection Dropdown */}
      {results.length > 1 && (
        <Card className="glass-card bg-slate-900/50 border-slate-700/50">
          <CardContent className="pt-6">
            <select 
              className="w-full bg-slate-800 text-white border border-slate-600 rounded-lg px-3 py-2"
              value={selectedResultId}
              onChange={(e) => handleResultSelection(e.target.value)}
            >
              {results.map((result) => (
                <option key={result.id} value={result.id}>
                  {result.type.toUpperCase()} - {new Date(result.timestamp).toLocaleString("tr-TR")}
                </option>
              ))}
            </select>
          </CardContent>
        </Card>
      )}

      {/* Ana Metrikler */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card bg-slate-900/50 border-slate-700/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Tespit Durumu</p>
                <p className="text-2xl font-bold text-white">{stats.detectionStatus}</p>
              </div>
              <Target className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card bg-slate-900/50 border-slate-700/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Toplam Tahmin</p>
                <p className="text-2xl font-bold text-white">{stats.totalPredictions}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card bg-slate-900/50 border-slate-700/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Kullanılan Model</p>
                <p className="text-2xl font-bold text-white">{stats.modelUsed}</p>
              </div>
              <Brain className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card bg-slate-900/50 border-slate-700/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Dataset Tipi</p>
                <p className="text-2xl font-bold text-white">{stats.datasetType}</p>
              </div>
              <Activity className="h-8 w-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grafik Bölümü */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Güven Skoru Dağılımı */}
        <Card className="glass-card bg-slate-900/50 border-slate-700/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Güven Skoru Dağılımı</CardTitle>
            <Button
              onClick={() => exportChartAsPNG(confidenceRef as React.RefObject<HTMLDivElement>, 'confidence-distribution')}
              disabled={exportingChart === 'confidence-distribution'}
              size="sm"
              variant="outline"
              className="glass-button"
            >
              {exportingChart === 'confidence-distribution' ? (
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <Download className="h-4 w-4" />
              )}
            </Button>
          </CardHeader>
          <CardContent>
            <div ref={confidenceRef}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockConfidenceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="range" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                    labelStyle={{ color: '#f3f4f6' }}
                  />
                  <Bar dataKey="count" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Model Performansı */}
        <Card className="glass-card bg-slate-900/50 border-slate-700/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Model Performansı</CardTitle>
            <Button
              onClick={() => exportChartAsPNG(performanceRef as React.RefObject<HTMLDivElement>, 'model-performance')}
              disabled={exportingChart === 'model-performance'}
              size="sm"
              variant="outline"
              className="glass-button"
            >
              {exportingChart === 'model-performance' ? (
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <Download className="h-4 w-4" />
              )}
            </Button>
          </CardHeader>
          <CardContent>
            <div ref={performanceRef}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="model" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                    labelStyle={{ color: '#f3f4f6' }}
                  />
                  <Bar dataKey="accuracy" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Light Curve Analizi */}
      <Card className="glass-card bg-slate-900/50 border-slate-700/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">Light Curve Analizi</CardTitle>
          <Button
            onClick={() => exportChartAsPNG(lightCurveRef as React.RefObject<HTMLDivElement>, 'light-curve')}
            disabled={exportingChart === 'light-curve'}
            size="sm"
            variant="outline"
            className="glass-button"
          >
            {exportingChart === 'light-curve' ? (
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <Download className="h-4 w-4" />
            )}
          </Button>
        </CardHeader>
        <CardContent>
          <div ref={lightCurveRef}>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={lightCurveData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                  labelStyle={{ color: '#f3f4f6' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="flux" 
                  stroke="#06b6d4" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderDetailed = () => (
    <div className="space-y-6">
      {/* Pipeline Çıktıları - Detaylı Sonuçlar */}
      <Card className="glass-card bg-slate-900/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white text-xl">Pipeline Çıktıları - Detaylı Sonuçlar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* KOI Pipeline Sonuçları */}
            {currentResult?.type === 'KOI' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white border-b border-slate-700 pb-2">KOI Pipeline Sonuçları</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300">Metrik</th>
                        <th className="text-left py-3 px-4 text-slate-300">Değer</th>
                        <th className="text-left py-3 px-4 text-slate-300">Açıklama</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">KepID</td>
                        <td className="py-3 px-4 text-white font-mono">{(currentResult as KOIPredictionResult).kepid || 'N/A'}</td>
                        <td className="py-3 px-4 text-slate-400">Kepler ID numarası</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Durum</td>
                        <td className="py-3 px-4 text-white">{stats.detectionStatus}</td>
                        <td className="py-3 px-4 text-slate-400">Genel tespit durumu</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Toplam Örnek</td>
                        <td className="py-3 px-4 text-white">{stats.totalPredictions}</td>
                        <td className="py-3 px-4 text-slate-400">İşlenen toplam veri noktası</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Tespit Edilen Exoplanet</td>
                        <td className="py-3 px-4 text-white">{stats.exoplanetCount}</td>
                        <td className="py-3 px-4 text-slate-400">Pozitif tespit sayısı</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Ortalama Flux</td>
                        <td className="py-3 px-4 text-white font-mono">{(currentResult as KOIPredictionResult).mean_flux?.toFixed(6) || 'N/A'}</td>
                        <td className="py-3 px-4 text-slate-400">Ortalama ışık akısı değeri</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Min Flux</td>
                        <td className="py-3 px-4 text-white font-mono">{(currentResult as KOIPredictionResult).min_flux?.toFixed(6) || 'N/A'}</td>
                        <td className="py-3 px-4 text-slate-400">Minimum ışık akısı değeri</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Max Flux</td>
                        <td className="py-3 px-4 text-white font-mono">{(currentResult as KOIPredictionResult).max_flux?.toFixed(6) || 'N/A'}</td>
                        <td className="py-3 px-4 text-slate-400">Maksimum ışık akısı değeri</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Kullanılan Model</td>
                        <td className="py-3 px-4 text-white">{stats.modelUsed}</td>
                        <td className="py-3 px-4 text-slate-400">ML algoritması</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">İşlem Süresi</td>
                        <td className="py-3 px-4 text-white">{stats.processingTime.toFixed(2)}s</td>
                        <td className="py-3 px-4 text-slate-400">Toplam analiz süresi</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Ortalama Güven Skoru</td>
                        <td className="py-3 px-4 text-white">{stats.confidence.toFixed(1)}%</td>
                        <td className="py-3 px-4 text-slate-400">Model güven ortalaması</td>
                      </tr>
                      {predictions?.model_performance && (
                        <>
                          <tr className="border-b border-slate-800">
                            <td className="py-3 px-4 text-white font-medium">Model Doğruluğu</td>
                            <td className="py-3 px-4 text-white">{((predictions?.model_performance?.accuracy || 0) * 100).toFixed(1)}%</td>
                            <td className="py-3 px-4 text-slate-400">Genel doğruluk oranı</td>
                          </tr>
                          <tr className="border-b border-slate-800">
                            <td className="py-3 px-4 text-white font-medium">Precision</td>
                            <td className="py-3 px-4 text-white">{((predictions?.model_performance?.precision || 0) * 100).toFixed(1)}%</td>
                            <td className="py-3 px-4 text-slate-400">Pozitif tahmin doğruluğu</td>
                          </tr>
                          <tr className="border-b border-slate-800">
                            <td className="py-3 px-4 text-white font-medium">Recall</td>
                            <td className="py-3 px-4 text-white">{((predictions?.model_performance?.recall || 0) * 100).toFixed(1)}%</td>
                            <td className="py-3 px-4 text-slate-400">Gerçek pozitifleri bulma oranı</td>
                          </tr>
                          <tr className="border-b border-slate-800">
                            <td className="py-3 px-4 text-white font-medium">F1 Skoru</td>
                            <td className="py-3 px-4 text-white">{((predictions?.model_performance?.f1_score || 0) * 100).toFixed(1)}%</td>
                            <td className="py-3 px-4 text-slate-400">Precision ve Recall harmonik ortalaması</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* K2 Pipeline Sonuçları */}
            {currentResult?.type === 'K2' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white border-b border-slate-700 pb-2">K2 Pipeline Sonuçları</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300">Metrik</th>
                        <th className="text-left py-3 px-4 text-slate-300">Değer</th>
                        <th className="text-left py-3 px-4 text-slate-300">Açıklama</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Durum</td>
                        <td className="py-3 px-4 text-white">{stats.detectionStatus}</td>
                        <td className="py-3 px-4 text-slate-400">Genel tespit durumu</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Toplam Örnek</td>
                        <td className="py-3 px-4 text-white">{stats.totalPredictions}</td>
                        <td className="py-3 px-4 text-slate-400">İşlenen toplam veri noktası</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Tespit Edilen Exoplanet</td>
                        <td className="py-3 px-4 text-white">{stats.exoplanetCount}</td>
                        <td className="py-3 px-4 text-slate-400">Pozitif tespit sayısı</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Kullanılan Model</td>
                        <td className="py-3 px-4 text-white">{stats.modelUsed}</td>
                        <td className="py-3 px-4 text-slate-400">ML algoritması</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">İşlem Süresi</td>
                        <td className="py-3 px-4 text-white">{stats.processingTime.toFixed(2)}s</td>
                        <td className="py-3 px-4 text-slate-400">Toplam analiz süresi</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Ortalama Güven Skoru</td>
                        <td className="py-3 px-4 text-white">{stats.confidence.toFixed(1)}%</td>
                        <td className="py-3 px-4 text-slate-400">Model güven ortalaması</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Dataset Bilgileri */}
            {predictions?.dataset_info && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white border-b border-slate-700 pb-2">Dataset Bilgileri</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300">Özellik</th>
                        <th className="text-left py-3 px-4 text-slate-300">Değer</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Dosya Adı</td>
                        <td className="py-3 px-4 text-white">{predictions?.dataset_info?.filename || 'N/A'}</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Dataset Boyutu</td>
                        <td className="py-3 px-4 text-white">{predictions?.dataset_info?.shape?.[0] || 0} satır × {predictions?.dataset_info?.shape?.[1] || 0} sütun</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Sütun Sayısı</td>
                        <td className="py-3 px-4 text-white">{predictions?.dataset_info?.columns?.length || 0}</td>
                      </tr>
                      <tr className="border-b border-slate-800">
                        <td className="py-3 px-4 text-white font-medium">Sütun Adları</td>
                        <td className="py-3 px-4 text-white text-xs">{predictions?.dataset_info?.columns?.join(", ") || 'N/A'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderAnalysis = () => (
    <div className="space-y-6">
      <Card className="glass-card bg-slate-900/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white text-xl flex items-center gap-2">
            <Activity className="h-5 w-5 text-cyan-400" />
            Detaylı Analiz
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentResult?.additional_analysis ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">İstatistiksel Analiz</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Ortalama Flux:</span>
                    <span className="text-white font-medium">
                      {currentResult.additional_analysis.mean_flux?.toFixed(6) || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Standart Sapma:</span>
                    <span className="text-white font-medium">
                      {currentResult.additional_analysis.std_flux?.toFixed(6) || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Veri Noktası:</span>
                    <span className="text-white font-medium">
                      {currentResult.additional_analysis.data_points || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {currentResult.additional_analysis.fuzzy_analysis && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">Fuzzy Analiz</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Flux Varyasyonu:</span>
                      <span className="text-white font-medium">
                        {currentResult.additional_analysis.fuzzy_analysis.flux_variation.toFixed(3)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Transit Derinliği:</span>
                      <span className="text-white font-medium">
                        {currentResult.additional_analysis.fuzzy_analysis.transit_depth.toFixed(3)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Fuzzy Skoru:</span>
                      <span className="text-white font-medium">
                        {currentResult.additional_analysis.fuzzy_analysis.fuzzy_score.toFixed(3)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <p className="text-slate-400">Bu sonuç için detaylı analiz verisi bulunmuyor.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  const renderExport = () => (
    <div className="space-y-6">
      <Card className="glass-card bg-slate-900/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white text-xl flex items-center gap-2">
            <Download className="h-5 w-5 text-green-400" />
            Dışa Aktarma Seçenekleri
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Grafik Dışa Aktarma</h3>
              <div className="space-y-3">
                <Button
                  onClick={() => exportChartAsPNG(lightCurveRef as React.RefObject<HTMLDivElement>, 'light-curve-analysis')}
                  disabled={exportingChart === 'light-curve-analysis'}
                  className="w-full glass-button justify-start"
                >
                  {exportingChart === 'light-curve-analysis' ? (
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  ) : (
                    <Download className="h-4 w-4 mr-2" />
                  )}
                  Light Curve Analizi PNG
                </Button>
                <Button
                  onClick={() => exportChartAsPNG(confidenceRef as React.RefObject<HTMLDivElement>, 'confidence-distribution')}
                  disabled={exportingChart === 'confidence-distribution'}
                  className="w-full glass-button justify-start"
                >
                  {exportingChart === 'confidence-distribution' ? (
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  ) : (
                    <FileImage className="h-4 w-4 mr-2" />
                  )}
                  Güven Skoru Dağılımı
                </Button>
                <Button
                  onClick={() => exportChartAsPNG(performanceRef as React.RefObject<HTMLDivElement>, 'model-performance')}
                  disabled={exportingChart === 'model-performance'}
                  className="w-full glass-button justify-start"
                >
                  {exportingChart === 'model-performance' ? (
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  ) : (
                    <BarChart3 className="h-4 w-4 mr-2" />
                  )}
                  Model Performansı
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Veri Dışa Aktarma</h3>
              <div className="space-y-3">
                <Button
                  onClick={exportResults}
                  className="w-full glass-button justify-start"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Sonuçları JSON Olarak İndir
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => router.back()}
              variant="outline"
              size="sm"
              className="glass-button"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Geri
            </Button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Analiz Sonuçları</h1>
              <p className="text-slate-400 text-sm sm:text-base">Exoplanet tespit sonuçlarınızı inceleyin</p>
            </div>
          </div>
          <Button
            onClick={refreshResults}
            variant="outline"
            size="sm"
            disabled={isLoading}
            className="glass-button"
          >
            {isLoading ? (
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
            ) : (
              <RefreshCw className="h-4 w-4 mr-2" />
            )}
            Yenile
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: "overview", label: "Genel Bakış", shortLabel: "Genel", icon: BarChart3 },
            { id: "detailed", label: "Detaylı Analiz", shortLabel: "Detaylı", icon: Target },
            { id: "analysis", label: "İleri Analiz", shortLabel: "İleri", icon: Activity },
            { id: "export", label: "Dışa Aktar", shortLabel: "Dışa Aktar", icon: Download }
          ].map((tab) => (
            <Button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "overview" | "detailed" | "analysis" | "export")}
              variant={activeTab === tab.id ? "default" : "outline"}
              size="sm"
              className={`glass-button ${
                activeTab === tab.id 
                  ? "bg-purple-600 hover:bg-purple-700 text-white"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </Button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === "overview" && renderOverview()}
          {activeTab === "detailed" && renderDetailed()}
          {activeTab === "analysis" && renderAnalysis()}
          {activeTab === "export" && renderExport()}
        </div>
      </div>
    </div>
  )
}