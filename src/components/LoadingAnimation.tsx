"use client"

import { useState, useEffect } from "react"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Zap, Activity, Target } from "lucide-react"

interface LoadingAnimationProps {
  isLoading: boolean
  progress?: number
  stage?: string
  message?: string
  logs?: string[]
}

export function LoadingAnimation({ 
  isLoading, 
  progress = 0, 
  stage = "İşleniyor", 
  message = "Lütfen bekleyin...",
  logs = []
}: LoadingAnimationProps) {
  const [dots, setDots] = useState("")

  useEffect(() => {
    if (!isLoading) return

    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? "" : prev + ".")
    }, 500)

    return () => clearInterval(interval)
  }, [isLoading])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="glass-card border-white/20 shadow-2xl rounded-2xl w-full max-w-md">
        <CardContent className="p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 mb-4">
              <Brain className="h-8 w-8 text-white animate-pulse" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {stage}{dots}
            </h3>
            <p className="text-sm text-white/70">
              {message}
            </p>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/70">İlerleme</span>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                %{Math.round(progress)}
              </Badge>
            </div>
            <Progress 
              value={progress} 
              className="h-2 bg-white/10"
            />
          </div>

          {/* Animated indicators */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center animate-bounce">
                <Activity className="h-4 w-4 text-white" />
              </div>
              <span className="text-xs text-white/60">Veri İşleme</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center animate-pulse">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-xs text-white/60">Model Eğitimi</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center animate-spin">
                <Target className="h-4 w-4 text-white" />
              </div>
              <span className="text-xs text-white/60">Optimizasyon</span>
            </div>
          </div>

          {/* Logs */}
          {logs.length > 0 && (
            <div className="bg-black/30 rounded-lg p-3 max-h-32 overflow-y-auto">
              <div className="space-y-1">
                {logs.slice(-5).map((log, index) => (
                  <p key={index} className="text-xs text-green-400 font-mono">
                    {log}
                  </p>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// Simple spinner component
export function Spinner({ size = "md", color = "purple" }: { 
  size?: "sm" | "md" | "lg"
  color?: "purple" | "cyan" | "green" 
}) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6", 
    lg: "h-8 w-8"
  }

  const colorClasses = {
    purple: "border-purple-500",
    cyan: "border-cyan-500",
    green: "border-green-500"
  }

  return (
    <div className={`
      animate-spin rounded-full border-2 border-transparent 
      ${sizeClasses[size]} ${colorClasses[color]}
      border-t-current
    `} />
  )
}

// Pulse loading dots
export function PulseDots() {
  return (
    <div className="flex items-center gap-1">
      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
    </div>
  )
}

// Training progress component
export function TrainingProgress({ 
  epoch, 
  totalEpochs, 
  loss, 
  accuracy, 
  isTraining 
}: {
  epoch: number
  totalEpochs: number
  loss: number
  accuracy: number
  isTraining: boolean
}) {
  const progress = (epoch / totalEpochs) * 100

  return (
    <LoadingAnimation
      isLoading={isTraining}
      progress={progress}
      stage="Model Eğitimi"
      message={`Epoch ${epoch}/${totalEpochs} - Doğruluk: %${(accuracy * 100).toFixed(1)}`}
      logs={[
        `Epoch ${epoch}/${totalEpochs}`,
        `Loss: ${loss.toFixed(4)}`,
        `Accuracy: ${(accuracy * 100).toFixed(2)}%`,
        `Progress: ${progress.toFixed(1)}%`
      ]}
    />
  )
}