"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Loader2, 
  CheckCircle, 
  AlertCircle, 
  Zap, 
  Sparkles,
  TrendingUp,
  Activity
} from "lucide-react"

// Floating particles animation
export function FloatingParticles({ count = 20 }: { count?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        />
      ))}
    </div>
  )
}

// Pulsing glow effect
export function PulsingGlow({ 
  children, 
  color = "blue", 
  intensity = "medium" 
}: { 
  children: React.ReactNode
  color?: "blue" | "green" | "purple" | "orange" | "red"
  intensity?: "low" | "medium" | "high"
}) {
  const colorClasses = {
    blue: "shadow-blue-500/50",
    green: "shadow-green-500/50", 
    purple: "shadow-purple-500/50",
    orange: "shadow-orange-500/50",
    red: "shadow-red-500/50"
  }

  const intensityClasses = {
    low: "shadow-lg",
    medium: "shadow-xl", 
    high: "shadow-2xl"
  }

  return (
    <div className={`animate-pulse-glow ${colorClasses[color]} ${intensityClasses[intensity]}`}>
      {children}
    </div>
  )
}

// Loading states with animations
export function AnimatedLoader({ 
  type = "spinner",
  message = "Yükleniyor...",
  progress
}: {
  type?: "spinner" | "dots" | "pulse" | "progress"
  message?: string
  progress?: number
}) {
  const [dots, setDots] = useState("")

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? "" : prev + ".")
    }, 500)
    return () => clearInterval(interval)
  }, [])

  if (type === "spinner") {
    return (
      <div className="flex items-center gap-3">
        <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
        <span className="text-gray-300">{message}</span>
      </div>
    )
  }

  if (type === "dots") {
    return (
      <div className="flex items-center gap-3">
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
        <span className="text-gray-300">{message}{dots}</span>
      </div>
    )
  }

  if (type === "pulse") {
    return (
      <div className="flex items-center gap-3">
        <div className="w-4 h-4 bg-blue-400 rounded-full animate-ping" />
        <span className="text-gray-300">{message}</span>
      </div>
    )
  }

  if (type === "progress" && progress !== undefined) {
    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-300">{message}</span>
          <span className="text-blue-400">{progress.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div 
            className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    )
  }

  return null
}

// Success/Error animations
export function StatusAnimation({ 
  status, 
  message 
}: { 
  status: "success" | "error" | "warning" | "info"
  message: string 
}) {
  const statusConfig = {
    success: {
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30"
    },
    error: {
      icon: AlertCircle,
      color: "text-red-400", 
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/30"
    },
    warning: {
      icon: AlertCircle,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10", 
      borderColor: "border-yellow-500/30"
    },
    info: {
      icon: Activity,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30"
    }
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className={`flex items-center gap-3 p-4 rounded-lg border ${config.bgColor} ${config.borderColor} animate-slide-in`}>
      <Icon className={`w-5 h-5 ${config.color} animate-bounce-in`} />
      <span className="text-gray-300">{message}</span>
    </div>
  )
}

// Hover effects
export function HoverCard({ 
  children, 
  className = "",
  glowColor = "blue" 
}: { 
  children: React.ReactNode
  className?: string
  glowColor?: "blue" | "green" | "purple" | "orange"
}) {
  const glowClasses = {
    blue: "hover:shadow-blue-500/20",
    green: "hover:shadow-green-500/20",
    purple: "hover:shadow-purple-500/20", 
    orange: "hover:shadow-orange-500/20"
  }

  return (
    <Card className={`
      transition-all duration-300 ease-out
      hover:scale-105 hover:shadow-2xl ${glowClasses[glowColor]}
      hover:-translate-y-1 cursor-pointer
      ${className}
    `}>
      {children}
    </Card>
  )
}

// Animated counter
export function AnimatedCounter({ 
  value, 
  duration = 2000,
  suffix = "",
  prefix = "" 
}: {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      setCount(Math.floor(progress * value))
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return (
    <span className="font-mono text-2xl font-bold">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}

// Typing animation
export function TypingAnimation({ 
  text, 
  speed = 50,
  className = "" 
}: {
  text: string
  speed?: number
  className?: string
}) {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, speed)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text, speed])

  return (
    <span className={className}>
      {displayText}
      <span className="animate-blink">|</span>
    </span>
  )
}

// Ripple effect button
export function RippleButton({ 
  children, 
  onClick,
  className = "",
  variant = "default"
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  variant?: "default" | "primary" | "success" | "danger"
}) {
  const [ripples, setRipples] = useState<Array<{ x: number, y: number, id: number }>>([])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const newRipple = { x, y, id: Date.now() }
    setRipples(prev => [...prev, newRipple])
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id))
    }, 600)
    
    onClick?.()
  }

  const variantClasses = {
    default: "bg-slate-700 hover:bg-slate-600",
    primary: "bg-blue-600 hover:bg-blue-500",
    success: "bg-green-600 hover:bg-green-500", 
    danger: "bg-red-600 hover:bg-red-500"
  }

  return (
    <Button
      onClick={handleClick}
      className={`relative overflow-hidden ${variantClasses[variant]} ${className}`}
    >
      {children}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20
          }}
        />
      ))}
    </Button>
  )
}

// Floating action button with animations
export function FloatingActionButton({ 
  icon: Icon, 
  onClick,
  tooltip,
  position = "bottom-right" 
}: {
  icon: React.ComponentType<any>
  onClick: () => void
  tooltip?: string
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left"
}) {
  const [showTooltip, setShowTooltip] = useState(false)

  const positionClasses = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6", 
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6"
  }

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      <Button
        onClick={onClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 
                   hover:from-blue-600 hover:to-purple-600 shadow-lg hover:shadow-xl
                   transition-all duration-300 hover:scale-110 animate-bounce-in"
      >
        <Icon className="w-6 h-6" />
      </Button>
      
      {tooltip && showTooltip && (
        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2
                        bg-black/80 text-white text-sm px-2 py-1 rounded whitespace-nowrap
                        animate-fade-in">
          {tooltip}
        </div>
      )}
    </div>
  )
}