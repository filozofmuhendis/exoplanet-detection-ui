"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatsWidgetProps {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ReactNode
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  color?: 'purple' | 'cyan' | 'green' | 'orange' | 'red'
}

const colorClasses = {
  purple: {
    bg: 'from-purple-500 to-violet-500',
    text: 'text-purple-400',
    border: 'border-purple-500/30'
  },
  cyan: {
    bg: 'from-cyan-500 to-blue-500',
    text: 'text-cyan-400',
    border: 'border-cyan-500/30'
  },
  green: {
    bg: 'from-green-500 to-emerald-500',
    text: 'text-green-400',
    border: 'border-green-500/30'
  },
  orange: {
    bg: 'from-orange-500 to-amber-500',
    text: 'text-orange-400',
    border: 'border-orange-500/30'
  },
  red: {
    bg: 'from-red-500 to-rose-500',
    text: 'text-red-400',
    border: 'border-red-500/30'
  }
}

export function StatsWidget({ 
  title, 
  value, 
  subtitle, 
  icon, 
  trend, 
  trendValue, 
  color = 'purple' 
}: StatsWidgetProps) {
  const colors = colorClasses[color]
  
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus

  return (
    <Card className={`glass-card border-white/10 shadow-xl rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border ${colors.border}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${colors.bg} shadow-lg`}>
                {icon}
              </div>
              <div>
                <p className="text-sm font-medium text-white/70">{title}</p>
                {subtitle && (
                  <p className="text-xs text-white/50">{subtitle}</p>
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-3xl font-bold text-white leading-none">
                {value}
              </p>
              
              {trend && trendValue && (
                <div className="flex items-center gap-2">
                  <div className={`
                    flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium
                    ${trend === 'up' 
                      ? 'bg-green-500/20 text-green-400' 
                      : trend === 'down' 
                        ? 'bg-red-500/20 text-red-400' 
                        : 'bg-gray-500/20 text-gray-400'
                    }
                  `}>
                    <TrendIcon className="h-3 w-3" />
                    <span>{trendValue}</span>
                  </div>
                  <span className="text-xs text-white/50">
                    son güncellemeye göre
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface StatsGridProps {
  stats: Array<{
    title: string
    value: string | number
    subtitle?: string
    icon: React.ReactNode
    trend?: 'up' | 'down' | 'neutral'
    trendValue?: string
    color?: 'purple' | 'cyan' | 'green' | 'orange' | 'red'
  }>
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatsWidget key={index} {...stat} />
      ))}
    </div>
  )
}