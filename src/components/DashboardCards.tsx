"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Plus, 
  Box, 
  FileText, 
  Upload, 
  Package, 
  Users,
  BarChart3,
  Activity,
  Target,
  Database,
  Telescope,
  TrendingUp,
  Settings,
  Zap
} from "lucide-react"

interface DashboardCardProps {
  title: string
  subtitle?: string
  icon: React.ReactNode
  color: string
  onClick?: () => void
  value?: string | number
  isAction?: boolean
}

const colorClasses = {
  teal: 'from-teal-500 to-emerald-500',
  blue: 'from-blue-500 to-cyan-500', 
  purple: 'from-purple-500 to-violet-500',
  orange: 'from-orange-500 to-amber-500',
  pink: 'from-pink-500 to-rose-500',
  green: 'from-green-500 to-emerald-500',
  indigo: 'from-indigo-500 to-purple-500',
  red: 'from-red-500 to-pink-500'
}

export function DashboardCard({ 
  title, 
  subtitle, 
  icon, 
  color, 
  onClick, 
  value, 
  isAction = false 
}: DashboardCardProps) {
  const colorClass = colorClasses[color as keyof typeof colorClasses] || colorClasses.blue

  return (
    <Card 
      className={`
        relative overflow-hidden cursor-pointer transition-all duration-300 
        hover-lift hover:shadow-xl border-slate-700/50 bg-slate-800/50 backdrop-blur-sm
        ${isAction ? 'hover:bg-slate-700/70 card-elevated' : 'hover:bg-slate-800/70 glass-card'}
        focus-ring group
      `}
      onClick={onClick}
    >
      <CardContent className="p-3 sm:p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white text-xs sm:text-sm md:text-base mb-1 truncate group-hover:text-gradient-primary transition-all duration-200">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-slate-400 mb-2 line-clamp-2 sm:line-clamp-none">
                {subtitle}
              </p>
            )}
            {value && (
              <p className="text-base sm:text-lg md:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-200">
                {value}
              </p>
            )}
          </div>
          <div className={`
            p-2 sm:p-2.5 md:p-3 rounded-lg bg-gradient-to-r ${colorClass} 
            flex items-center justify-center text-white shadow-lg
            group-hover:scale-110 group-hover:shadow-xl transition-all duration-300
            hover-glow
          `}>
            <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
              {icon}
            </div>
          </div>
        </div>
        
        {/* Subtle gradient overlay for enhanced visual appeal */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </CardContent>
    </Card>
  )
}

interface DashboardGridProps {
  onActionClick?: (action: string) => void
  onStatsClick?: (stat: string) => void
}

export function DashboardGrid({ onActionClick, onStatsClick }: DashboardGridProps) {
  const actionCards = [
    {
      id: 'new-project',
      title: 'YENİ PROJE',
      subtitle: 'Yeni bir exoplanet analizi başlat',
      icon: <Plus className="h-6 w-6" />,
      color: 'teal',
      isAction: true
    },
    {
      id: 'upload-data',
      title: 'VERİ YÜKLE',
      subtitle: 'Light curve verilerini yükle',
      icon: <Upload className="h-6 w-6" />,
      color: 'blue',
      isAction: true
    },
  ]

  const statsCards = [
    {
      id: 'total-detections',
      title: 'TOPLAM TESPİT',
      value: '1,247',
      subtitle: 'Başarılı exoplanet tespiti',
      icon: <Telescope className="h-6 w-6" />,
      color: 'green'
    },
    {
      id: 'accuracy-rate',
      title: 'DOĞRULUK ORANI',
      value: '94.2%',
      subtitle: 'Model performansı',
      icon: <Target className="h-6 w-6" />,
      color: 'blue'
    },
    {
      id: 'processed-data',
      title: 'İŞLENEN VERİ',
      value: '2.8TB',
      subtitle: 'Toplam analiz edilen veri',
      icon: <Database className="h-6 w-6" />,
      color: 'purple'
    },
    {
      id: 'active-models',
      title: 'AKTİF MODELLER',
      value: '12',
      subtitle: 'Çalışan ML modeli',
      icon: <Activity className="h-6 w-6" />,
      color: 'pink'
    },
    {
      id: 'processing-speed',
      title: 'İŞLEM HIZI',
      value: '847ms',
      subtitle: 'Ortalama analiz süresi',
      icon: <Zap className="h-6 w-6" />,
      color: 'orange'
    },
    {
      id: 'success-trend',
      title: 'BAŞARI TRENDİ',
      value: '+12.5%',
      subtitle: 'Son ay artış oranı',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'indigo'
    }
  ]

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Quick Actions Section */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
          <h2 className="text-lg sm:text-xl font-bold text-white">Hızlı İşlemler</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {actionCards.map((card) => (
            <DashboardCard
              key={card.id}
              title={card.title}
              subtitle={card.subtitle}
              icon={card.icon}
              color={card.color}
              isAction={card.isAction}
              onClick={() => onActionClick?.(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Statistics Section */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full"></div>
          <h2 className="text-lg sm:text-xl font-bold text-white">Sistem İstatistikleri</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
          {statsCards.map((card) => (
            <DashboardCard
              key={card.id}
              title={card.title}
              subtitle={card.subtitle}
              value={card.value}
              icon={card.icon}
              color={card.color}
              onClick={() => onStatsClick?.(card.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Exoplanet specific dashboard for the current app
export function ExoplanetDashboard({ onActionClick }: { onActionClick?: (action: string) => void }) {
  const exoplanetActions = [
    {
      id: 'upload-data',
      title: 'VERİ YÜKLE',
      subtitle: 'CSV dosyası yükle',
      icon: <Upload className="h-6 w-6" />,
      color: 'teal'
    },
    {
      id: 'preprocess',
      title: 'ÖN İŞLEME',
      subtitle: 'Veri temizleme',
      icon: <Settings className="h-6 w-6" />,
      color: 'blue'
    },
    {
      id: 'model-selection',
      title: 'MODEL SEÇİMİ',
      subtitle: 'Algoritma ayarları',
      icon: <Box className="h-6 w-6" />,
      color: 'purple'
    },
    {
      id: 'k2-pipeline',
      title: 'K2 ML PİPELİNE',
      subtitle: 'K2 veri seti analizi',
      icon: <Zap className="h-6 w-6" />,
      color: 'indigo'
    },
    {
      id: 'detection',
      title: 'TESPİT',
      subtitle: 'Exoplanet analizi',
      icon: <Telescope className="h-6 w-6" />,
      color: 'orange'
    },
    {
      id: 'results',
      title: 'SONUÇLAR',
      subtitle: 'Tespit sonuçları',
      icon: <BarChart3 className="h-6 w-6" />,
      color: 'green'
    },
    {
      id: 'export',
      title: 'DIŞA AKTAR',
      subtitle: 'Rapor oluştur',
      icon: <FileText className="h-6 w-6" />,
      color: 'pink'
    }
  ]

  const exoplanetStats = [
    {
      id: 'detected',
      title: 'TESPİT EDİLEN',
      subtitle: 'Exoplanet sayısı',
      value: '47',
      icon: <Telescope className="h-6 w-6" />,
      color: 'purple'
    },
    {
      id: 'accuracy',
      title: 'DOĞRULUK',
      subtitle: 'Model performansı',
      value: '94.2%',
      icon: <Target className="h-6 w-6" />,
      color: 'green'
    },
    {
      id: 'dataset',
      title: 'VERİ SETİ',
      subtitle: 'İşlenen kayıt',
      value: '15,847',
      icon: <Database className="h-6 w-6" />,
      color: 'blue'
    },
    {
      id: 'speed',
      title: 'İŞLEM HIZI',
      subtitle: 'Ortalama süre',
      value: '2.3s',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'orange'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-12">
      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <div className="p-1.5 rounded bg-gradient-to-r from-blue-500 to-cyan-500">
            <Zap className="h-4 w-4 text-white" />
          </div>
          Hızlı İşlemler
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {exoplanetActions.map((card) => (
            <DashboardCard
              key={card.id}
              title={card.title}
              subtitle={card.subtitle}
              icon={card.icon}
              color={card.color}
              onClick={() => onActionClick?.(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Performance Stats */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <div className="p-1.5 rounded bg-gradient-to-r from-green-500 to-emerald-500">
            <BarChart3 className="h-4 w-4 text-white" />
          </div>
          Performans İstatistikleri
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {exoplanetStats.map((card) => (
            <DashboardCard
              key={card.id}
              title={card.title}
              subtitle={card.subtitle}
              value={card.value}
              icon={card.icon}
              color={card.color}
            />
          ))}
        </div>
      </div>
    </div>
  )
}