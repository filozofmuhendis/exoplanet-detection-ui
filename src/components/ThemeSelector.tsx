'use client'

import React from 'react'
import { Palette, Check } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'

export function ThemeSelector() {
  const { theme, setTheme, themes } = useTheme()

  return (
    <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Palette className="h-5 w-5" />
          Tema Seçimi
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {themes.map((themeOption) => (
            <Button
              key={themeOption.id}
              variant={theme === themeOption.id ? "default" : "outline"}
              className={`
                relative h-auto p-4 justify-start text-left
                ${theme === themeOption.id 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-blue-500' 
                  : 'bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-600/50'
                }
              `}
              onClick={() => setTheme(themeOption.id)}
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  {/* Theme preview */}
                  <div className="flex gap-1">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: themeOption.colors.primary }}
                    />
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: themeOption.colors.secondary }}
                    />
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: themeOption.colors.accent }}
                    />
                  </div>
                  
                  <span className="font-medium">{themeOption.name}</span>
                </div>
                
                {theme === themeOption.id && (
                  <Check className="h-4 w-4" />
                )}
              </div>
            </Button>
          ))}
        </div>
        
        {/* Theme preview */}
        <div className="mt-4 p-4 rounded-lg bg-slate-700/30 border border-slate-600">
          <div className="text-sm text-slate-400 mb-2">Önizleme:</div>
          <div 
            className={`
              h-20 rounded-lg bg-gradient-to-br ${themes.find(t => t.id === theme)?.colors.background}
              border border-slate-600 flex items-center justify-center
            `}
          >
            <div className="text-center">
              <div className="text-sm font-medium text-white mb-1">
                {themes.find(t => t.id === theme)?.name} Teması
              </div>
              <div className="flex gap-2 justify-center">
                {themes.find(t => t.id === theme) && (
                  <>
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: themes.find(t => t.id === theme)!.colors.primary }}
                    />
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: themes.find(t => t.id === theme)!.colors.secondary }}
                    />
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: themes.find(t => t.id === theme)!.colors.accent }}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}