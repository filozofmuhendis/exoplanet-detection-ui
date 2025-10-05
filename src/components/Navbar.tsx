"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Telescope, Info, Settings, Sun, Moon, Menu, X, Sparkles, Home, BarChart3, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface NavbarProps {
  onInfoClick: () => void
  onSettingsClick: () => void
  onMenuToggle: () => void
  isSidebarOpen: boolean
}

export function Navbar({ onInfoClick, onSettingsClick, onMenuToggle, isSidebarOpen }: NavbarProps) {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Menu toggle and Logo */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onMenuToggle}
              className="lg:hidden text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
            >
              {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300">
                  <Telescope className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              
              <div className="hidden sm:block">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                    ExoDetect AI
                  </h1>
                  <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs px-2 py-0.5">
                    v2.0
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  Exoplanet Discovery Platform
                </p>
              </div>
              
              <div className="sm:hidden">
                <h1 className="text-lg font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  ExoDetect
                </h1>
              </div>
            </Link>
          </div>

          {/* Center - Navigation Links (hidden on mobile) */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors">
                <Home className="h-4 w-4 mr-2" />
                Ana Sayfa
              </Button>
            </Link>
            <Link href="/results">
              <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors">
                <BarChart3 className="h-4 w-4 mr-2" />
                Sonuçlar
              </Button>
            </Link>
          </div>

          {/* Right side - Action buttons */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onInfoClick}
              className="text-slate-300 hover:text-cyan-300 hover:bg-slate-800/50 p-2 rounded-lg transition-colors"
              title="Bilgi Paneli"
            >
              <Info className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onSettingsClick}
              className="text-slate-300 hover:text-purple-300 hover:bg-slate-800/50 p-2 rounded-lg transition-colors"
              title="Ayarlar"
            >
              <Settings className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="text-slate-300 hover:text-yellow-300 hover:bg-slate-800/50 p-2 rounded-lg transition-colors"
              title="Tema Değiştir"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Status indicator */}
            <div className="hidden sm:flex items-center gap-2 ml-3 px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-300 font-medium">Online</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
    </nav>
  )
}