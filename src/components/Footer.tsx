"use client"

import { Badge } from "@/components/ui/badge"
import { Telescope, Sparkles } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="relative z-10 bg-slate-950/80 backdrop-blur-xl border-t border-slate-700/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500">
                <Telescope className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold bg-gradient-to-r text-black from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                Astro-Neuron Exoplanet Detection AI
              </h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Yapay zeka destekli gelişmiş algoritmalar ile uzayın derinliklerinde gizli dünyaları keşfedin.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Hızlı Erişim</h4>
            <div className="space-y-2">
              <Link 
                href="/?section=dashboard"
                className="block text-sm text-slate-400 hover:text-white transition-colors duration-200"
              >
                Ana Panel
              </Link>
              <Link 
                href="/?section=upload"
                className="block text-sm text-slate-400 hover:text-white transition-colors duration-200"
              >
                Veri Yükleme
              </Link>
              <Link 
                href="/results" 
                className="block text-sm text-slate-400 hover:text-white transition-colors duration-200"
              >
                Sonuçlar
              </Link>
            </div>
          </div>

          {/* Tech Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Teknoloji</h4>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs">
                AI/ML
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs">
                NASA Kepler
              </Badge>
              <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-xs">
                Deep Learning
              </Badge>
            </div>
            <p className="text-xs text-slate-500">
              © 2024 Exoplanet Detection Platform. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}