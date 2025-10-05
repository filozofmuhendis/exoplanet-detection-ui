"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Eye, Search, TrendingUp, AlertCircle, CheckCircle, Zap, Target, Activity, Brain, Sparkles } from "lucide-react"
import { InteractiveChart, LightCurveChart, TrainingMetricsChart } from "./InteractiveChart"
import { apiService, PredictionResponse, BatchPredictionResponse } from "@/lib/api"

interface DetectionResult {
  id: string
  status: 'confirmed' | 'candidate' | 'false_positive'
  confidence: number
  period?: number
  depth?: number
  duration?: number
  prediction: number
  fuzzyResult?: {
    membership_values: Record<string, number>
    final_decision: string
  }
}

interface AnalysisState {
  isAnalyzing: boolean
  progress: number
  currentStep: string
  results: DetectionResult[]
  error?: string
}

export function DetectionPanel() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    isAnalyzing: false,
    progress: 0,
    currentStep: '',
    results: []
  })

  const [selectedModel, setSelectedModel] = useState<string>('cnn')
  const [useFuzzyLogic, setUseFuzzyLogic] = useState<boolean>(false)

  // API sağlık durumunu kontrol et
  useEffect(() => {
    checkAPIHealth()
  }, [])

  const checkAPIHealth = async () => {
    try {
      const health = await apiService.checkHealth()
      console.log('API Health:', health)
    } catch (error) {
      console.error('API Health Check Failed:', error)
    }
  }

  const handleStartAnalysis = async () => {
    setAnalysisState(prev => ({
      ...prev,
      isAnalyzing: true,
      progress: 0,
      currentStep: 'Analiz başlatılıyor...',
      error: undefined
    }))

    try {
      // İlerleme simülasyonu
      const progressSteps = [
        { progress: 20, step: 'Veri hazırlanıyor...' },
        { progress: 40, step: 'Model yükleniyor...' },
        { progress: 60, step: 'Tahmin yapılıyor...' },
        { progress: 80, step: 'Sonuçlar işleniyor...' },
        { progress: 100, step: 'Analiz tamamlandı!' }
      ]

      for (const { progress, step } of progressSteps) {
        setAnalysisState(prev => ({ ...prev, progress, currentStep: step }))
        await new Promise(resolve => setTimeout(resolve, 1000))
      }

      // Örnek veri ile API çağrısı
      const sampleData = apiService.generateSampleLightCurve()
      const predictionRequest = {
        data: {
          flux_values: sampleData,
          time_values: Array.from({ length: sampleData.length }, (_, i) => i * 0.1)
        },
        model_type: selectedModel,
        use_fuzzy: useFuzzyLogic
      }
      
      const result = await apiService.predictSingle(predictionRequest)

      if (result.success && result.data) {
        const detectionResult: DetectionResult = {
          id: `detection_${Date.now()}`,
          status: result.data.prediction > 0.5 ? 'confirmed' : 'candidate',
          confidence: result.data.confidence,
          prediction: result.data.prediction,
          period: Math.random() * 10 + 1, // Mock değerler
          depth: Math.random() * 0.05 + 0.01,
          duration: Math.random() * 8 + 2,
          fuzzyResult: result.data.additional_analysis?.fuzzy_result as {
            membership_values: Record<string, number>
            final_decision: string
          } | undefined
        }

        setAnalysisState(prev => ({
          ...prev,
          isAnalyzing: false,
          results: [...prev.results, detectionResult],
          currentStep: 'Analiz başarıyla tamamlandı!'
        }))
      } else {
        throw new Error(result.error || 'Analiz sırasında hata oluştu')
      }
    } catch (error) {
      console.error('Analysis error:', error)
      setAnalysisState(prev => ({
        ...prev,
        isAnalyzing: false,
        progress: 0,
        currentStep: '',
        error: error instanceof Error ? error.message : 'Bilinmeyen hata'
      }))
    }
  }

  const handleBatchAnalysis = async () => {
    setAnalysisState(prev => ({
      ...prev,
      isAnalyzing: true,
      progress: 0,
      currentStep: 'Toplu analiz başlatılıyor...',
      error: undefined
    }))

    try {
      // CSV dosyası oluştur (örnek veri)
      const csvContent = `time,flux
${Array.from({ length: 100 }, (_, i) => `${i},${1 + Math.sin(i * 0.1) * 0.1 + Math.random() * 0.05 - 0.025}`).join('\n')}`
      
      const blob = new Blob([csvContent], { type: 'text/csv' })
      const file = new File([blob], 'sample_lightcurve.csv', { type: 'text/csv' })

      setAnalysisState(prev => ({ ...prev, progress: 50, currentStep: 'Toplu tahmin yapılıyor...' }))

      const result = await apiService.predictBatch(file, selectedModel, useFuzzyLogic)

      if (result.success && result.data) {
        const batchResults: DetectionResult[] = result.data.results.map((res, index) => ({
          id: `batch_${Date.now()}_${index}`,
          status: res.prediction > 0.5 ? 'confirmed' : 'candidate',
          confidence: res.confidence,
          prediction: res.prediction,
          period: Math.random() * 10 + 1,
          depth: Math.random() * 0.05 + 0.01,
          duration: Math.random() * 8 + 2
        }))

        setAnalysisState(prev => ({
          ...prev,
          isAnalyzing: false,
          progress: 100,
          results: [...prev.results, ...batchResults],
          currentStep: 'Toplu analiz tamamlandı!'
        }))
      } else {
        throw new Error(result.error || 'Toplu analiz sırasında hata oluştu')
      }
    } catch (error) {
      console.error('Batch analysis error:', error)
      setAnalysisState(prev => ({
        ...prev,
        isAnalyzing: false,
        progress: 0,
        currentStep: '',
        error: error instanceof Error ? error.message : 'Bilinmeyen hata'
      }))
    }
  }

  const clearResults = () => {
    setAnalysisState(prev => ({
      ...prev,
      results: [],
      error: undefined
    }))
  }

  const getStatusBadge = (status: DetectionResult['status']) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30 font-medium">Onaylandı</Badge>
      case 'candidate':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 font-medium">Aday</Badge>
      case 'false_positive':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30 font-medium">Yanlış Pozitif</Badge>
    }
  }

  const getStatusIcon = (status: DetectionResult['status']) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case 'candidate':
        return <AlertCircle className="h-4 w-4 text-yellow-400" />
      case 'false_positive':
        return <AlertCircle className="h-4 w-4 text-red-400" />
    }
  }

  // Mock data for charts
  const lightCurveData = {
    time: Array.from({length: 100}, (_, i) => i),
    flux: Array.from({length: 100}, () => Math.random() * 0.1 + 0.95)
  }

  const trainingData = {
    epochs: Array.from({length: 50}, (_, i) => i + 1),
    accuracy: Array.from({length: 50}, (_, i) => 0.5 + (i / 50) * 0.45 + Math.random() * 0.05),
    loss: Array.from({length: 50}, (_, i) => 2 - (i / 50) * 1.5 + Math.random() * 0.1)
  }

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Model Selection */}
      <Card className="glass-panel border-slate-700/50 shadow-2xl card-elevated hover-lift">
        <CardHeader className="pb-3 sm:pb-4">
          <CardTitle className="text-base sm:text-lg lg:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover-glow">
              <Brain className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <span className="leading-tight">Analiz Ayarları</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-300 mb-2">
                Model Seçimi
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus-ring transition-all duration-200"
                disabled={analysisState.isAnalyzing}
              >
                <option value="cnn">CNN Model</option>
                <option value="resnet">ResNet Model</option>
                <option value="transformer">Transformer Model</option>
              </select>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="fuzzy-logic-detection"
                checked={useFuzzyLogic}
                onChange={(e) => setUseFuzzyLogic(e.target.checked)}
                disabled={analysisState.isAnalyzing}
                className="w-4 h-4 text-cyan-600 bg-slate-800 border-slate-600 rounded focus:ring-cyan-500 focus-ring"
              />
              <label htmlFor="fuzzy-logic-detection" className="text-xs sm:text-sm font-medium text-slate-300">
                Fuzzy Logic Kullan
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Control Panel */}
      <Card className="glass-panel border-slate-700/50 shadow-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500">
              <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <span className="leading-tight">Exoplanet Tespiti</span>
          </CardTitle>
          <CardDescription className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Makine öğrenmesi algoritmaları ile ışık eğrisi analizi
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {analysisState.error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <span className="text-red-400 font-medium">Hata:</span>
              </div>
              <p className="text-red-300 mt-2">{analysisState.error}</p>
            </div>
          )}

          {analysisState.isAnalyzing ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">{analysisState.currentStep}</span>
                <span className="text-cyan-400 font-bold">{analysisState.progress}%</span>
              </div>
              <Progress 
                value={analysisState.progress} 
                className="h-3 bg-slate-700/50 rounded-full overflow-hidden"
              />
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Activity className="h-4 w-4 animate-pulse text-cyan-400" />
                <span>Sinyal işleme ve özellik çıkarımı yapılıyor...</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleStartAnalysis}
                disabled={analysisState.isAnalyzing}
                className="glass-button bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-medium flex items-center justify-center gap-2 px-6 py-3 text-base w-full sm:w-auto"
              >
                <Search className="h-5 w-5" />
                <span>Tekli Analiz</span>
              </Button>
              <Button 
                onClick={handleBatchAnalysis}
                disabled={analysisState.isAnalyzing}
                className="glass-button bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium flex items-center justify-center gap-2 px-6 py-3 text-base w-full sm:w-auto"
              >
                <Target className="h-5 w-5" />
                <span>Toplu Analiz</span>
              </Button>
              <Button 
                variant="outline"
                onClick={clearResults}
                disabled={analysisState.isAnalyzing || analysisState.results.length === 0}
                className="glass-button border-slate-600/50 text-slate-300 hover:bg-slate-800/50 hover:border-slate-500/70 flex items-center justify-center gap-2 px-6 py-3 text-base w-full sm:w-auto"
              >
                <TrendingUp className="h-5 w-5" />
                <span>Sonuçları Temizle</span>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detection Results */}
      {analysisState.results.length > 0 && (
        <Card className="glass-panel border-slate-700/50 shadow-2xl">
          <CardHeader className="pb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 sm:gap-3">
                  <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500">
                    <Target className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <span className="leading-tight">Tespit Sonuçları</span>
                </CardTitle>
                <CardDescription className="text-slate-300 mt-2 text-sm sm:text-base leading-relaxed">
                  {analysisState.results.length} potansiyel exoplanet tespit edildi
                </CardDescription>
              </div>
              <Button className="glass-button bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-medium flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto">
                <Download className="h-4 w-4" />
                <span>Rapor İndir</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {analysisState.results.map((result) => (
                <div key={result.id} className="glass-card p-6 sm:p-8 border border-slate-700/50">
                  <div className="flex flex-col items-start justify-between gap-6">
                    <div className="flex items-start gap-6 flex-1 w-full">
                      <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-slate-600/50 shrink-0">
                        {getStatusIcon(result.status)}
                      </div>
                      <div className="space-y-4 flex-1 min-w-0">
                        <div className="flex flex-col items-start gap-2">
                          <h3 className="font-semibold text-white text-base sm:text-lg">Exoplanet #{result.id}</h3>
                          {getStatusBadge(result.status)}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="space-y-1">
                            <p className="text-slate-400">Güven</p>
                            <p className="text-white font-medium">{(result.confidence * 100).toFixed(1)}%</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-slate-400">Tahmin</p>
                            <p className="text-white font-medium">{(result.prediction * 100).toFixed(1)}%</p>
                          </div>
                          {result.period && (
                            <div className="space-y-1">
                              <p className="text-slate-400">Periyot</p>
                              <p className="text-white font-medium">{result.period.toFixed(1)} gün</p>
                            </div>
                          )}
                          {result.depth && (
                            <div className="space-y-1">
                              <p className="text-slate-400">Derinlik</p>
                              <p className="text-white font-medium">{(result.depth * 100).toFixed(2)}%</p>
                            </div>
                          )}
                        </div>
                        {result.fuzzyResult && (
                          <div className="mt-4 p-3 bg-slate-800/50 rounded-lg border border-slate-600/50">
                            <p className="text-sm text-slate-300 mb-2">Fuzzy Logic Sonucu:</p>
                            <p className="text-cyan-400 font-medium">{result.fuzzyResult.final_decision}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 w-full">
                      <Button
                        variant="outline"
                        size="sm"
                        className="glass-button border-slate-600/50 text-slate-300 hover:bg-slate-800/50 hover:border-slate-500/70 text-sm px-4 py-2 w-full"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        <span>Detaylar</span>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Charts and Analysis */}
      <Card className="glass-panel border-slate-700/50 shadow-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500">
              <Activity className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <span className="leading-tight">Veri Analizi</span>
          </CardTitle>
          <CardDescription className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Işık eğrileri ve model performans metrikleri
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="lightcurve" className="w-full">
            <TabsList className="glass-card border border-slate-700/50 p-1 mb-8">
              <TabsTrigger 
                value="lightcurve" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-blue-600 data-[state=active]:text-white text-slate-300 font-medium px-4 py-2"
              >
                Işık Eğrisi
              </TabsTrigger>
              <TabsTrigger 
                value="training" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-blue-600 data-[state=active]:text-white text-slate-300 font-medium px-4 py-2"
              >
                Model Metrikleri
              </TabsTrigger>
              <TabsTrigger 
                value="interactive" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-blue-600 data-[state=active]:text-white text-slate-300 font-medium px-4 py-2"
              >
                İnteraktif Analiz
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="lightcurve" className="space-y-4">
              <div className="glass-card p-4 sm:p-6 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-cyan-400" />
                  <h3 className="text-lg font-semibold text-white">Işık Eğrisi Analizi</h3>
                </div>
                <LightCurveChart data={lightCurveData} />
              </div>
            </TabsContent>
            
            <TabsContent value="training" className="space-y-4">
              <div className="glass-card p-4 sm:p-6 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                  <h3 className="text-lg font-semibold text-white">Model Performansı</h3>
                </div>
                <TrainingMetricsChart {...trainingData} />
              </div>
            </TabsContent>
            
            <TabsContent value="interactive" className="space-y-4">
              <div className="glass-card p-4 sm:p-6 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="h-5 w-5 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">İnteraktif Görselleştirme</h3>
                </div>
                <InteractiveChart 
                  title="İnteraktif Görselleştirme" 
                  data={lightCurveData.time.map((t, i) => ({ x: [t], y: [lightCurveData.flux[i]] }))}
                />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}