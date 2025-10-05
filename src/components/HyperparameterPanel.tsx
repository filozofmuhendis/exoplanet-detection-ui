"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Settings, Brain, Zap, Target, TrendingUp, Save, RotateCcw, Activity } from "lucide-react"

interface HyperparameterConfig {
  learningRate: number
  batchSize: number
  epochs: number
  dropout: number
  useEarlyStopping: boolean
  patience: number
  validationSplit: number
}

export function HyperparameterPanel() {
  const [config, setConfig] = useState<HyperparameterConfig>({
    learningRate: 0.001,
    batchSize: 32,
    epochs: 100,
    dropout: 0.2,
    useEarlyStopping: true,
    patience: 10,
    validationSplit: 0.2
  })

  const [isOptimizing, setIsOptimizing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    console.log("Saving configuration:", config)
    setTimeout(() => setIsSaving(false), 1000)
  }

  const handleReset = () => {
    setConfig({
      learningRate: 0.001,
      batchSize: 32,
      epochs: 100,
      dropout: 0.2,
      useEarlyStopping: true,
      patience: 10,
      validationSplit: 0.2
    })
  }

  const handleOptimize = () => {
    setIsOptimizing(true)
    // Simulate optimization
    setTimeout(() => {
      setIsOptimizing(false)
    }, 3000)
  }

  return (
    <div className="space-y-8 sm:space-y-12 bg-white min-h-screen p-4">
      {/* Main Configuration Panel */}
      <Card className="bg-white border-gray-200 shadow-lg rounded-2xl">
        <CardHeader className="pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
            <div className="flex-1">
              <CardTitle className="text-xl sm:text-2xl font-bold text-black flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 rounded-xl bg-gray-100 border border-gray-300">
                  <Settings className="h-5 w-5 sm:h-6 sm:w-6 text-black" />
                </div>
                <span className="leading-tight">Hiperparametre Ayarları</span>
              </CardTitle>
              <CardDescription className="text-gray-600 mt-2 text-sm sm:text-base leading-relaxed">
                Model performansını optimize etmek için parametreleri ayarlayın
              </CardDescription>
            </div>
            <Badge 
              variant="secondary" 
              className="bg-gray-100 text-black border-gray-300 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm shrink-0"
            >
              Yapılandırma
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-8 sm:space-y-12">
          {/* Learning Parameters */}
          <div className="bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-200">
            <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100 border border-gray-300">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-black">Öğrenme Parametreleri</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-4">
                <Label htmlFor="learningRate" className="text-black font-medium text-sm sm:text-base">
                  Öğrenme Oranı
                </Label>
                <div className="space-y-3">
                  <Slider
                    value={[config.learningRate]}
                    onValueChange={(value) => setConfig({...config, learningRate: value[0]})}
                    max={0.01}
                    min={0.0001}
                    step={0.0001}
                    className="w-full"
                  />
                  <Input
                    id="learningRate"
                    type="number"
                    value={config.learningRate}
                    onChange={(e) => setConfig({...config, learningRate: parseFloat(e.target.value)})}
                    className="bg-white border-gray-300 text-black placeholder:text-gray-500 focus:border-gray-500 focus:ring-gray-500"
                    step="0.0001"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="batchSize" className="text-black font-medium">
                  Batch Boyutu
                </Label>
                <div className="space-y-3">
                  <Slider
                    value={[config.batchSize]}
                    onValueChange={(value) => setConfig({...config, batchSize: value[0]})}
                    max={128}
                    min={8}
                    step={8}
                    className="w-full"
                  />
                  <Input
                    id="batchSize"
                    type="number"
                    value={config.batchSize}
                    onChange={(e) => setConfig({...config, batchSize: parseInt(e.target.value)})}
                    className="bg-white border-gray-300 text-black placeholder:text-gray-500 focus:border-gray-500 focus:ring-gray-500"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="epochs" className="text-black font-medium">
                  Epoch Sayısı
                </Label>
                <div className="space-y-3">
                  <Slider
                    value={[config.epochs]}
                    onValueChange={(value) => setConfig({...config, epochs: value[0]})}
                    max={500}
                    min={10}
                    step={10}
                    className="w-full"
                  />
                  <Input
                    id="epochs"
                    type="number"
                    value={config.epochs}
                    onChange={(e) => setConfig({...config, epochs: parseInt(e.target.value)})}
                    className="bg-white border-gray-300 text-black placeholder:text-gray-500 focus:border-gray-500 focus:ring-gray-500"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="dropout" className="text-black font-medium">
                  Dropout Oranı
                </Label>
                <div className="space-y-3">
                  <Slider
                    value={[config.dropout]}
                    onValueChange={(value) => setConfig({...config, dropout: value[0]})}
                    max={0.8}
                    min={0.0}
                    step={0.1}
                    className="w-full"
                  />
                  <Input
                    id="dropout"
                    type="number"
                    value={config.dropout}
                    onChange={(e) => setConfig({...config, dropout: parseFloat(e.target.value)})}
                    className="bg-white border-gray-300 text-black placeholder:text-gray-500 focus:border-gray-500 focus:ring-gray-500"
                    step="0.1"
                  />
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-gray-300" />

          {/* Training Options */}
          <div className="bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-200">
            <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100 border border-gray-300">
                <Target className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-black">Eğitim Seçenekleri</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 bg-white rounded-lg border border-gray-200 gap-4 sm:gap-0">
                <div className="space-y-2 flex-1">
                  <Label htmlFor="earlyStopping" className="text-black font-medium text-sm sm:text-base">
                    Erken Durdurma
                  </Label>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Overfitting&apos;i önlemek için
                  </p>
                </div>
                <Switch
                  id="earlyStopping"
                  checked={config.useEarlyStopping}
                  onCheckedChange={(checked) => setConfig({...config, useEarlyStopping: checked})}
                  className="focus:ring-gray-500"
                />
              </div>

              {config.useEarlyStopping && (
                <div className="space-y-4">
                  <Label htmlFor="patience" className="text-black font-medium text-sm sm:text-base">
                    Sabır (Patience)
                  </Label>
                  <Input
                    id="patience"
                    type="number"
                    value={config.patience}
                    onChange={(e) => setConfig({...config, patience: parseInt(e.target.value)})}
                    className="bg-white border-gray-300 text-black placeholder:text-gray-500 focus:border-gray-500 focus:ring-gray-500"
                  />
                </div>
              )}

              <div className="space-y-4 lg:col-span-2">
                <Label htmlFor="validationSplit" className="text-black font-medium text-sm sm:text-base">
                  Doğrulama Oranı
                </Label>
                <div className="space-y-3">
                  <Slider
                    value={[config.validationSplit]}
                    onValueChange={(value) => setConfig({...config, validationSplit: value[0]})}
                    max={0.4}
                    min={0.1}
                    step={0.05}
                    className="w-full"
                  />
                  <Input
                    id="validationSplit"
                    type="number"
                    value={config.validationSplit}
                    onChange={(e) => setConfig({...config, validationSplit: parseFloat(e.target.value)})}
                    className="bg-white border-gray-300 text-black placeholder:text-gray-500 focus:border-gray-500 focus:ring-gray-500"
                    step="0.05"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-between items-stretch sm:items-center">
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-black text-white hover:bg-gray-800 flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto focus:ring-gray-500"
              >
                {isSaving ? (
                  <>
                    <Activity className="h-4 w-4 animate-spin" />
                    <span className="truncate">Kaydediliyor...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span className="truncate">Kaydet</span>
                  </>
                )}
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="bg-white text-black border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto focus:ring-gray-500"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="truncate">Sıfırla</span>
              </Button>
            </div>
            
            <Button
              onClick={handleOptimize}
              disabled={isOptimizing}
              className="bg-black text-white hover:bg-gray-800 flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto focus:ring-gray-500"
            >
              <Zap className="h-4 w-4" />
              <span className="truncate">{isOptimizing ? "Optimize Ediliyor..." : "Otomatik Optimize"}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card className="bg-white border-gray-200 shadow-lg rounded-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-lg sm:text-xl font-bold text-black flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-xl bg-gray-100 border border-gray-300">
              <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
            </div>
            <span className="leading-tight">Performans Metrikleri</span>
          </CardTitle>
          <CardDescription className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Mevcut konfigürasyonun beklenen performansı
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100 border border-gray-300">
                  <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">~94.2%</div>
              <div className="text-xs sm:text-sm text-gray-600">Beklenen Doğruluk</div>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100 border border-gray-300">
                  <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">~45 dk</div>
              <div className="text-xs sm:text-sm text-gray-600">Tahmini Eğitim Süresi</div>
            </div>

            <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 text-center sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-center mb-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100 border border-gray-300">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-black mb-1">~0.15</div>
              <div className="text-xs sm:text-sm text-gray-600">Beklenen Loss</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}