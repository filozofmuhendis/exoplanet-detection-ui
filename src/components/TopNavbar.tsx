"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { 
  Telescope, 
  Info, 
  Settings, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Sparkles,
  Home,
  BarChart3,
  Database,
  Brain
} from "lucide-react"

interface TopNavbarProps {
  onInfoClick: () => void
  onSettingsClick: () => void
  onMenuToggle: () => void
  isSidebarOpen: boolean
  activeStep?: string
  onStepChange?: (step: string) => void
}

export function TopNavbar({ 
  onInfoClick, 
  onSettingsClick, 
  onMenuToggle, 
  isSidebarOpen,
  activeStep,
  onStepChange 
}: TopNavbarProps) {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
  }

  const quickNavItems = [
    { id: "dashboard", label: "Ana Panel", icon: Home },
    { id: "upload", label: "Veri Yükleme", icon: Database },
    { id: "model", label: "Model", icon: Brain },
    { id: "results", label: "Sonuçlar", icon: BarChart3 }
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-slate-700/50">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        {/* Left - Logo and Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <div className="relative p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 shadow-lg hover-glow">
            <Telescope className="h-5 w-5 sm:h-6 sm:w-6 text-white relative z-10" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-50 blur-sm"></div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl font-bold text-gradient-primary truncate">
                  Exoplanet Detection
                </h1>
                <Sparkles className="h-4 w-4 text-cyan-400 animate-pulse" />
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                AI-Powered Discovery Platform
              </p>
            </div>
            <div className="sm:hidden">
              <h1 className="text-lg font-bold text-gradient-primary truncate">ExoDetect</h1>
            </div>
          </div>
        </div>

        {/* Center - Quick Navigation (Hidden on mobile) */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-800/50 rounded-xl p-1 mx-4">
          {quickNavItems.map((item) => {
            const Icon = item.icon
            const isActive = activeStep === item.id
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onStepChange?.(item.id)}
                className={`
                  flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'text-white bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </Button>
            )
          })}
        </div>

        {/* Right - Action buttons */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onInfoClick}
            className="glass-button text-white hover:text-cyan-300 p-2 sm:p-2.5 rounded-xl focus-ring"
            title="Bilgi Paneli"
          >
            <Info className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onSettingsClick}
            className="glass-button text-white hover:text-purple-300 p-2 sm:p-2.5 rounded-xl focus-ring"
            title="Ayarlar"
          >
            <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="glass-button text-white hover:text-yellow-300 p-2 sm:p-2.5 rounded-xl focus-ring"
            title="Tema Değiştir"
          >
            {isDarkMode ? <Sun className="h-4 w-4 sm:h-5 sm:w-5" /> : <Moon className="h-4 w-4 sm:h-5 sm:w-5" />}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuToggle}
            className="lg:hidden glass-button text-white hover:text-white p-2 sm:p-2.5 rounded-xl focus-ring"
            title="Menü"
          >
            {isSidebarOpen ? (
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </Button>
        </div>
      </div>
      
      {/* Mobile Quick Navigation */}
      <div className="lg:hidden border-t border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center justify-around px-2 py-2 overflow-x-auto custom-scrollbar">
          {quickNavItems.map((item) => {
            const Icon = item.icon
            const isActive = activeStep === item.id
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onStepChange?.(item.id)}
                className={`
                  flex flex-col items-center gap-1 px-2 py-2 rounded-lg
                  transition-all duration-200 min-w-0 flex-shrink-0
                  ${isActive 
                    ? 'text-white bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs font-medium truncate">{item.label}</span>
              </Button>
            )
          })}
        </div>
      </div>
      
      {/* Subtle bottom glow effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
    </nav>
  )
}