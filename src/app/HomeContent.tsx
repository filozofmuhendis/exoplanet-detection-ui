"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { DetectionPanel } from "@/components/DetectionPanel"
import { Footer } from "@/components/Footer"
import { DataUpload } from "@/components/DataUpload"
import { InfoPanel } from "@/components/InfoPanel"
import { ExoplanetDashboard } from "@/components/DashboardCards"
import { LogPanel } from "@/components/LogPanel"
import { HyperparameterPanel } from "@/components/HyperparameterPanel"
import { ThemeSelector } from "@/components/ThemeSelector"
import { K2Pipeline } from "@/components/K2Pipeline"
import { KOIPipeline } from "@/components/KOIPipeline"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Telescope, Brain, Zap, BarChart3, Upload, Settings, Sparkles, Globe, Rocket } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/Navbar"

const steps = [
  {
    id: "dashboard",
    title: "Ana Panel",
    description: "Genel bakış",
    icon: BarChart3
  },
  {
    id: "upload",
    title: "Veri Yükleme",
    description: "CSV dosyası yükle",
    icon: Upload
  },
  {
    id: "preprocessing", 
    title: "Ön İşleme",
    description: "Veri temizleme",
    icon: Settings
  },
  {
    id: "model",
    title: "Model Seçimi", 
    description: "Algoritma ayarları",
    icon: Brain
  },
  {
    id: "k2-pipeline",
    title: "K2 ML Pipeline",
    description: "K2 veri seti analizi",
    icon: Zap
  },
  {
    id: "koi-pipeline",
    title: "KOI ML Pipeline",
    description: "KOI veri seti analizi",
    icon: Rocket
  },
  {
    id: "detection",
    title: "Tespit",
    description: "Exoplanet analizi",
    icon: Telescope
  },
  {
    id: "logs",
    title: "Loglar",
    description: "İşlem geçmişi",
    icon: Globe
  }
]

export default function HomeContent() {
  const [activeStep, setActiveStep] = useState("dashboard")
  const [showInfo, setShowInfo] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const searchParams = useSearchParams()

  // Handle URL-based section navigation
  useEffect(() => {
    const section = searchParams.get('section')
    if (section) {
      setActiveStep(section)
    }
  }, [searchParams])

  // Section change event listener for navigation
  useEffect(() => {
    const handleSectionChange = (event: CustomEvent) => {
      setActiveStep(event.detail)
      // Update URL without page reload
      const url = new URL(window.location.href)
      url.searchParams.set('section', event.detail)
      window.history.pushState({}, '', url.toString())
    }

    window.addEventListener('changeSection', handleSectionChange as EventListener)
    
    return () => {
      window.removeEventListener('changeSection', handleSectionChange as EventListener)
    }
  }, [])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const renderContent = () => {
    if (showInfo) return <InfoPanel />
    if (showSettings) return (
      <div className="space-y-6">
        <HyperparameterPanel />
      </div>
    )

    switch (activeStep) {
      case "dashboard":
        return (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className={`relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white/95 via-blue-50/80 to-white/95 border border-slate-200/50 backdrop-blur-xl p-4 sm:p-6 md:p-8 lg:p-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="absolute inset-0 bg-[url('/stars.svg')] opacity-20"></div>
              <div className="relative z-10">
                <div className="text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-800 via-indigo-700 to-blue-900 bg-clip-text text-transparent leading-tight">
                  Astro-Neuron
                </div>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-700 mb-6 sm:mb-8 max-w-2xl leading-relaxed">
                  Yapay zeka destekli gelişmiş algoritmalar ile uzayın derinliklerinde gizli dünyaları keşfedin. 
                  NASA Kepler verilerini analiz ederek exoplanet tespiti yapın.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Button 
                    onClick={() => setActiveStep("upload")}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <Upload className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Analizi Başlat
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setShowInfo(true)}
                    className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300"
                  >
                    <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Daha Fazla Bilgi
                  </Button>
                </div>
              </div>
            </div>

            {/* Dashboard Cards */}
            <ExoplanetDashboard />

            {/* Quick Start Guide */}
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg">
              <CardHeader>
                <CardTitle className="text-slate-800 text-xl sm:text-2xl flex items-center gap-2">
                  <Rocket className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                  Hızlı Başlangıç Rehberi
                </CardTitle>
                <CardDescription className="text-slate-600 text-sm sm:text-base">
                  Exoplanet tespiti için adım adım süreç
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {steps.slice(0, 4).map((step, index) => {
                    const Icon = step.icon
                    return (
                      <div 
                        key={step.id}
                        className="group cursor-pointer p-4 sm:p-6 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/50 hover:border-blue-300/50 transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                        onClick={() => setActiveStep(step.id)}
                      >
                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                          <div className="p-2 sm:p-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300">
                            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                            {index + 1}
                          </span>
                        </div>
                        <h3 className="font-semibold text-slate-800 mb-1 sm:mb-2 text-sm sm:text-base group-hover:text-blue-700 transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case "upload":
        return <DataUpload />
      case "preprocessing":
        return (
          <div className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-slate-800 flex items-center gap-2">
                  <Settings className="h-5 w-5 text-blue-600" />
                  Veri Ön İşleme
                </CardTitle>
                <CardDescription className="text-slate-600">
                  Verilerinizi analiz için hazırlayın
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-4">
                  Veri ön işleme adımları otomatik olarak gerçekleştirilecektir:
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Eksik değerlerin temizlenmesi
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Normalizasyon işlemleri
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Özellik çıkarımı
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )
      case "model":
        return (
          <div className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50">
              <CardHeader>
                <CardTitle className="text-slate-800 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-blue-600" />
                  Model Seçimi ve Ayarları
                </CardTitle>
                <CardDescription className="text-slate-600">
                  Analiz için kullanılacak algoritmaları yapılandırın
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800">Mevcut Modeller</h3>
                    <div className="space-y-3">
                      <div className="p-4 border border-slate-200 rounded-lg">
                        <h4 className="font-medium text-slate-800">CNN (Convolutional Neural Network)</h4>
                        <p className="text-sm text-slate-600 mt-1">Derin öğrenme tabanlı görüntü analizi</p>
                      </div>
                      <div className="p-4 border border-slate-200 rounded-lg">
                        <h4 className="font-medium text-slate-800">Random Forest</h4>
                        <p className="text-sm text-slate-600 mt-1">Ensemble öğrenme algoritması</p>
                      </div>
                      <div className="p-4 border border-slate-200 rounded-lg">
                        <h4 className="font-medium text-slate-800">SVM (Support Vector Machine)</h4>
                        <p className="text-sm text-slate-600 mt-1">Destek vektör makinesi</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800">Hiperparametreler</h3>
                    <Button 
                      onClick={() => setShowSettings(true)}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      Gelişmiş Ayarlar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case "k2-pipeline":
        return <K2Pipeline />
      case "koi-pipeline":
        return <KOIPipeline />
      case "detection":
        return <DetectionPanel />
      case "logs":
        return <LogPanel logs={[]} />
      default:
        return <ExoplanetDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
      <Navbar 
        onInfoClick={() => setShowInfo(!showInfo)}
        onSettingsClick={() => setShowSettings(!showSettings)}
        onMenuToggle={() => {}}
        isSidebarOpen={false}
      />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {renderContent()}
      </main>

      <Footer />

      {/* Info Modal */}
      {showInfo && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-slate-800">Sistem Bilgileri</h2>
              <button 
                onClick={() => setShowInfo(false)}
                className="text-slate-600 hover:text-slate-800 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <InfoPanel />
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md border border-slate-200 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-slate-800">Ayarlar</h2>
              <button 
                onClick={() => setShowSettings(false)}
                className="text-slate-600 hover:text-slate-800 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <HyperparameterPanel />
          </div>
        </div>
      )}
    </div>
  )
}