'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'dark' | 'light' | 'space' | 'cosmic' | 'nebula'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  themes: {
    id: Theme
    name: string
    colors: {
      primary: string
      secondary: string
      accent: string
      background: string
      surface: string
      text: string
    }
  }[]
}

const themes = [
  {
    id: 'dark' as Theme,
    name: 'Karanlık',
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      background: 'from-slate-950 via-slate-900 to-slate-950',
      surface: 'bg-slate-800/50',
      text: 'text-white'
    }
  },
  {
    id: 'space' as Theme,
    name: 'Uzay',
    colors: {
      primary: '#4f46e5',
      secondary: '#7c3aed',
      accent: '#0ea5e9',
      background: 'from-indigo-950 via-purple-950 to-slate-950',
      surface: 'bg-indigo-900/30',
      text: 'text-indigo-100'
    }
  },
  {
    id: 'cosmic' as Theme,
    name: 'Kozmik',
    colors: {
      primary: '#ec4899',
      secondary: '#f59e0b',
      accent: '#10b981',
      background: 'from-pink-950 via-purple-950 to-orange-950',
      surface: 'bg-pink-900/30',
      text: 'text-pink-100'
    }
  },
  {
    id: 'nebula' as Theme,
    name: 'Nebula',
    colors: {
      primary: '#06b6d4',
      secondary: '#8b5cf6',
      accent: '#f59e0b',
      background: 'from-cyan-950 via-blue-950 to-purple-950',
      surface: 'bg-cyan-900/30',
      text: 'text-cyan-100'
    }
  },
  {
    id: 'light' as Theme,
    name: 'Aydınlık',
    colors: {
      primary: '#2563eb',
      secondary: '#7c3aed',
      accent: '#0891b2',
      background: 'from-slate-50 via-blue-50 to-indigo-50',
      surface: 'bg-white/80',
      text: 'text-slate-900'
    }
  }
]

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const savedTheme = localStorage.getItem('exoplanet-theme') as Theme
    if (savedTheme && themes.find(t => t.id === savedTheme)) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('exoplanet-theme', theme)
    
    // Apply theme to document root
    const root = document.documentElement
    const currentTheme = themes.find(t => t.id === theme)
    
    if (currentTheme) {
      root.style.setProperty('--theme-primary', currentTheme.colors.primary)
      root.style.setProperty('--theme-secondary', currentTheme.colors.secondary)
      root.style.setProperty('--theme-accent', currentTheme.colors.accent)
      
      // Update body class for theme-specific styles
      document.body.className = `theme-${theme}`
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}