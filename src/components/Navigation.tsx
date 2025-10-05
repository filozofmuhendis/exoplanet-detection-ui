"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Telescope } from "lucide-react"

interface NavigationProps {
  activeTab: string
  onTabChange: (value: string) => void
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-8">
          <div className="flex items-center space-x-3 sm:space-x-4 lg:space-x-5">
            <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4">
              <div className="p-1.5 sm:p-2 lg:p-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 shrink-0">
                <Telescope className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold gradient-text leading-tight">
                  Exoplanet Detection
                </h1>
                <p className="text-xs sm:text-sm lg:text-base text-white/70 hidden sm:block leading-relaxed">
                  AI-Powered Discovery Platform
                </p>
              </div>
            </div>
          </div>
          
          <Tabs value={activeTab} onValueChange={onTabChange} className="w-full sm:w-auto max-w-full">
            <TabsList className="glass-card border border-white/20 p-1 grid grid-cols-2 sm:grid-cols-4 w-full sm:w-auto min-w-0">
              <TabsTrigger 
                value="detection" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white text-white/80 hover:text-white transition-all duration-300 text-xs sm:text-sm lg:text-base px-2 sm:px-3 lg:px-4 py-2 sm:py-2.5 lg:py-3 min-w-0 truncate"
              >
                <span className="sm:hidden">Tespit</span>
                <span className="hidden sm:inline lg:hidden">Tespit</span>
                <span className="hidden lg:inline">Tespit</span>
              </TabsTrigger>
              <TabsTrigger 
                value="parameters" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white text-white/80 hover:text-white transition-all duration-300 text-xs sm:text-sm lg:text-base px-2 sm:px-3 lg:px-4 py-2 sm:py-2.5 lg:py-3 min-w-0 truncate"
              >
                <span className="sm:hidden">Param.</span>
                <span className="hidden sm:inline lg:hidden">Param.</span>
                <span className="hidden lg:inline">Parametreler</span>
              </TabsTrigger>
              <TabsTrigger 
                value="upload" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white text-white/80 hover:text-white transition-all duration-300 text-xs sm:text-sm lg:text-base px-2 sm:px-3 lg:px-4 py-2 sm:py-2.5 lg:py-3 min-w-0 truncate"
              >
                <span className="sm:hidden">Veri</span>
                <span className="hidden sm:inline lg:hidden">Veri</span>
                <span className="hidden lg:inline">Veri Yükleme</span>
              </TabsTrigger>
              <TabsTrigger 
                value="info" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white text-white/80 hover:text-white transition-all duration-300 text-xs sm:text-sm lg:text-base px-2 sm:px-3 lg:px-4 py-2 sm:py-2.5 lg:py-3 min-w-0 truncate"
              >
                <span className="sm:hidden">Bilgi</span>
                <span className="hidden sm:inline lg:hidden">Bilgi</span>
                <span className="hidden lg:inline">Bilgi</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
    </header>
  )
}