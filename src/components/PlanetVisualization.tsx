"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Telescope, Globe, Orbit } from "lucide-react"

interface PlanetData {
  name: string
  type: "terrestrial" | "gas_giant" | "ice_giant" | "super_earth"
  size: number
  distance: number
  temperature: number
  probability: number
}

interface PlanetVisualizationProps {
  planets: PlanetData[]
  selectedPlanet?: string
  onPlanetSelect?: (planet: string) => void
}

const planetColors = {
  terrestrial: "from-orange-400 to-red-600",
  gas_giant: "from-yellow-300 to-orange-500", 
  ice_giant: "from-blue-300 to-cyan-500",
  super_earth: "from-green-400 to-emerald-600"
}

const planetSizes = {
  small: "w-8 h-8",
  medium: "w-12 h-12", 
  large: "w-16 h-16",
  xlarge: "w-20 h-20"
}

function Planet({ planet, isSelected, onClick }: { 
  planet: PlanetData
  isSelected: boolean
  onClick: () => void 
}) {
  const getSizeClass = (size: number) => {
    if (size < 0.5) return planetSizes.small
    if (size < 1.0) return planetSizes.medium
    if (size < 2.0) return planetSizes.large
    return planetSizes.xlarge
  }

  return (
    <div className="relative group">
      {/* Orbit ring */}
      <div className={`absolute inset-0 rounded-full border border-white/20 ${isSelected ? 'border-blue-400/60' : ''} animate-spin-slow`} 
           style={{ 
             width: `${Math.max(100, planet.distance * 50)}px`,
             height: `${Math.max(100, planet.distance * 50)}px`,
             animationDuration: `${10 + planet.distance * 5}s`
           }}>
        
        {/* Planet */}
        <div 
          className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                     ${getSizeClass(planet.size)} rounded-full cursor-pointer
                     bg-gradient-to-br ${planetColors[planet.type]}
                     shadow-lg hover:shadow-xl transition-all duration-300
                     ${isSelected ? 'ring-2 ring-blue-400 ring-opacity-60' : ''}
                     hover:scale-110 group-hover:animate-pulse`}
          onClick={onClick}
          style={{
            boxShadow: isSelected 
              ? '0 0 20px rgba(59, 130, 246, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1)'
              : '0 0 15px rgba(0, 0, 0, 0.3), inset 0 0 15px rgba(255, 255, 255, 0.1)'
          }}
        >
          {/* Planet surface details */}
          <div className="absolute inset-0 rounded-full opacity-30">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
            <div className="absolute top-1 left-1 w-2 h-2 bg-white/40 rounded-full blur-sm"></div>
            <div className="absolute bottom-2 right-1 w-1 h-1 bg-white/30 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Planet info tooltip */}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      bg-black/80 backdrop-blur-sm rounded-lg p-3 text-xs text-white
                      border border-white/20 z-10 min-w-max">
        <div className="font-semibold text-blue-300">{planet.name}</div>
        <div className="text-gray-300">Tip: {planet.type.replace('_', ' ')}</div>
        <div className="text-gray-300">Boyut: {planet.size.toFixed(1)}x Dünya</div>
        <div className="text-gray-300">Mesafe: {planet.distance.toFixed(1)} AU</div>
        <div className="text-gray-300">Sıcaklık: {planet.temperature}K</div>
        <div className="text-green-400">Olasılık: {(planet.probability * 100).toFixed(1)}%</div>
      </div>
    </div>
  )
}

export function PlanetVisualization({ 
  planets, 
  selectedPlanet, 
  onPlanetSelect 
}: PlanetVisualizationProps) {
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 360)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm border-slate-700/50">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
              <Telescope className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-lg text-white">Gezegen Sistemi</CardTitle>
              <p className="text-sm text-gray-400">Tespit edilen exoplanetler</p>
            </div>
          </div>
          <Badge variant="outline" className="text-blue-400 border-blue-400/50">
            {planets.length} Gezegen
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="relative w-full h-96 flex items-center justify-center overflow-hidden">
          {/* Central star */}
          <div className="absolute w-6 h-6 bg-gradient-to-br from-yellow-300 to-orange-500 
                         rounded-full shadow-lg animate-pulse z-10"
               style={{
                 boxShadow: '0 0 30px rgba(251, 191, 36, 0.8), 0 0 60px rgba(251, 191, 36, 0.4)'
               }}>
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/40 to-transparent"></div>
          </div>

          {/* Planets */}
          {planets.map((planet, index) => (
            <Planet
              key={planet.name}
              planet={planet}
              isSelected={selectedPlanet === planet.name}
              onClick={() => onPlanetSelect?.(planet.name)}
            />
          ))}

          {/* Background grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full" 
                 style={{
                   backgroundImage: `
                     radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px),
                     radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 1px, transparent 1px)
                   `,
                   backgroundSize: '50px 50px'
                 }}>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(planetColors).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${color}`}></div>
              <span className="text-xs text-gray-400 capitalize">
                {type.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Sample data for demonstration
export const samplePlanets: PlanetData[] = [
  {
    name: "Kepler-442b",
    type: "super_earth",
    size: 1.34,
    distance: 0.409,
    temperature: 233,
    probability: 0.97
  },
  {
    name: "HD 40307g",
    type: "super_earth", 
    size: 7.1,
    distance: 0.6,
    temperature: 198,
    probability: 0.84
  },
  {
    name: "Gliese 667Cc",
    type: "terrestrial",
    size: 3.8,
    distance: 0.125,
    temperature: 277,
    probability: 0.92
  },
  {
    name: "TOI-715b",
    type: "gas_giant",
    size: 2.1,
    distance: 1.2,
    temperature: 150,
    probability: 0.76
  }
]