"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Upload, 
  Settings, 
  Brain, 
  BarChart3, 
  ChevronRight,
  Database,
  Zap,
  Target,
  CheckCircle,
  Clock,
  Activity
} from "lucide-react"

interface SidebarProps {
  activeStep: string
  onStepChange: (step: string) => void
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  {
    id: "upload",
    title: "Veri Yükleme",
    description: "CSV dosyası yükle",
    icon: Upload,
    step: 1,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "preprocessing",
    title: "Ön İşleme",
    description: "Veri temizleme",
    icon: Database,
    step: 2,
    color: "from-green-500 to-emerald-500"
  },
  {
    id: "model",
    title: "Model Seçimi",
    description: "Algoritma ayarları",
    icon: Brain,
    step: 3,
    color: "from-purple-500 to-violet-500"
  },
  {
    id: "results",
    title: "Sonuçlar",
    description: "Tespit sonuçları",
    icon: BarChart3,
    step: 4,
    color: "from-orange-500 to-red-500"
  }
]

export function Sidebar({ activeStep, onStepChange, isOpen, onClose }: SidebarProps) {
  const currentStepIndex = menuItems.findIndex(item => item.id === activeStep)
  const progressPercentage = ((currentStepIndex + 1) / menuItems.length) * 100

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-20 h-[calc(100vh-5rem)] w-80 z-40
        glass-panel border-r border-slate-700/50 backdrop-blur-xl
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:relative lg:top-0 lg:h-full lg:translate-x-0
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">İş Akışı</h2>
                <p className="text-xs text-slate-400">Adım adım tespit süreci</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">İlerleme</span>
                <span className="text-white font-medium">{Math.round(progressPercentage)}%</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>

          <Separator className="bg-slate-700/50 mb-6" />

          {/* Menu items */}
          <nav className="space-y-3">
            {menuItems.map((item, index) => {
              const Icon = item.icon
              const isActive = activeStep === item.id
              const isCompleted = index < currentStepIndex
              const isPending = index > currentStepIndex
              
              return (
                <div key={item.id} className="relative">
                  <Button
                    variant="ghost"
                    onClick={() => onStepChange(item.id)}
                    className={`
                      w-full justify-start p-4 h-auto text-left rounded-xl
                      transition-all duration-300 ease-in-out interactive-hover
                      ${isActive 
                        ? 'glass-card border border-blue-500/30 text-white shadow-lg shadow-blue-500/10' 
                        : isCompleted
                          ? 'glass-card border border-green-500/20 text-white hover:border-green-500/40'
                          : 'glass-card border border-slate-700/30 text-slate-300 hover:text-white hover:border-slate-600/50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-4 w-full">
                      {/* Step indicator */}
                      <div className="relative">
                        <div className={`
                          w-10 h-10 rounded-xl flex items-center justify-center
                          transition-all duration-300 ease-in-out
                          ${isActive 
                            ? `bg-gradient-to-r ${item.color} shadow-lg shadow-blue-500/25` 
                            : isCompleted
                              ? 'bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg shadow-green-500/25'
                              : 'bg-slate-700/50 border border-slate-600/50'
                          }
                        `}>
                          {isCompleted ? (
                            <CheckCircle className="h-5 w-5 text-white" />
                          ) : isPending ? (
                            <Clock className="h-5 w-5 text-slate-400" />
                          ) : (
                            <Icon className="h-5 w-5 text-white" />
                          )}
                        </div>
                        
                        {/* Connection line to next step */}
                        {index < menuItems.length - 1 && (
                          <div className={`
                            absolute top-12 left-5 w-px h-8
                            transition-colors duration-300
                            ${isCompleted ? 'bg-green-500/50' : 'bg-slate-600/30'}
                          `} />
                        )}
                        
                        {/* Step number badge */}
                        <div className={`
                          absolute -top-1 -right-1 w-6 h-6 rounded-full
                          flex items-center justify-center text-xs font-bold
                          ${isActive 
                            ? 'bg-blue-500 text-white' 
                            : isCompleted 
                              ? 'bg-green-500 text-white' 
                              : 'bg-slate-600 text-slate-300'
                          }
                        `}>
                          {item.step}
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold truncate">{item.title}</h3>
                          {isCompleted && (
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs px-2 py-1">
                              ✓ Tamam
                            </Badge>
                          )}
                          {isActive && (
                            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs px-2 py-1">
                              <Clock className="h-3 w-3 mr-1" />
                              Aktif
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-400 truncate">{item.description}</p>
                      </div>
                      
                      {/* Arrow indicator */}
                      <ChevronRight className={`
                        h-5 w-5 transition-all duration-300
                        ${isActive ? 'rotate-90 text-blue-400' : 'text-slate-500'}
                      `} />
                    </div>
                  </Button>
                  
                  {/* Connection line */}
                  {index < menuItems.length - 1 && (
                    <div className="absolute left-10 top-16 w-0.5 h-6 bg-gradient-to-b from-slate-600 to-transparent" />
                  )}
                </div>
              )
            })}
          </nav>

          {/* Status info */}
          <div className="mt-8 p-4 glass-card rounded-xl border border-slate-700/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500">
                <Target className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-semibold text-white">Sistem Durumu</span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Tamamlanan Adım:</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-green-400 font-medium">{currentStepIndex}/4</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Aktif Adım:</span>
                <span className="text-blue-400 font-medium">
                  {menuItems.find(item => item.id === activeStep)?.title || 'Bilinmiyor'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Durum:</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                  <span className="text-blue-400 font-medium">Hazır</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}