"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Terminal, 
  Download, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  Circle,
  CheckCircle,
  AlertTriangle,
  XCircle
} from "lucide-react"

interface LogEntry {
  id: string
  timestamp: Date
  level: 'info' | 'success' | 'warning' | 'error'
  message: string
  details?: string
}

interface LogPanelProps {
  logs: LogEntry[]
  isCollapsed?: boolean
  onToggleCollapse?: () => void
  onClearLogs?: () => void
  onExportLogs?: () => void
  maxHeight?: string
}

const logLevelConfig = {
  info: {
    icon: Circle,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20'
  },
  success: {
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20'
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20'
  },
  error: {
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20'
  }
}

export function LogPanel({ 
  logs, 
  isCollapsed = false, 
  onToggleCollapse,
  onClearLogs,
  onExportLogs,
  maxHeight = "300px"
}: LogPanelProps) {
  const [filter, setFilter] = useState<'all' | 'info' | 'success' | 'warning' | 'error'>('all')
  const logContainerRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new logs are added
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [logs])

  const filteredLogs = filter === 'all' ? logs : logs.filter(log => log.level === filter)

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    })
  }

  const getLogCounts = () => {
    return {
      total: logs.length,
      info: logs.filter(log => log.level === 'info').length,
      success: logs.filter(log => log.level === 'success').length,
      warning: logs.filter(log => log.level === 'warning').length,
      error: logs.filter(log => log.level === 'error').length
    }
  }

  const counts = getLogCounts()

  return (
    <Card className="glass-card border-white/20 shadow-xl rounded-2xl">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-white flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
              <Terminal className="h-5 w-5 text-white" />
            </div>
            Sistem Logları
            <Badge className="bg-white/10 text-white border-0">
              {counts.total}
            </Badge>
          </CardTitle>
          
          <div className="flex items-center gap-2">
            {onExportLogs && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onExportLogs}
                className="text-white/70 hover:text-white hover:bg-white/10"
                title="Logları İndir"
              >
                <Download className="h-4 w-4" />
              </Button>
            )}
            
            {onClearLogs && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearLogs}
                className="text-white/70 hover:text-white hover:bg-white/10"
                title="Logları Temizle"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
            
            {onToggleCollapse && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleCollapse}
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                {isCollapsed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </div>

        {!isCollapsed && (
          <>
            <Separator className="bg-white/10" />
            
            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={filter === 'all' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setFilter('all')}
                className={`text-xs ${filter === 'all' ? 'bg-purple-500 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
              >
                Tümü ({counts.total})
              </Button>
              
              {Object.entries(logLevelConfig).map(([level, config]) => {
                const count = counts[level as keyof typeof counts]
                if (count === 0) return null
                
                return (
                  <Button
                    key={level}
                    variant={filter === level ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setFilter(level as 'all' | 'info' | 'warning' | 'error' | 'success')}
                    className={`text-xs ${
                      filter === level 
                        ? `${config.bg} ${config.color} border ${config.border}` 
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)} ({count})
                  </Button>
                )
              })}
            </div>
          </>
        )}
      </CardHeader>

      {!isCollapsed && (
        <CardContent className="pt-0">
          <div 
            ref={logContainerRef}
            className="bg-black/30 rounded-lg p-3 font-mono text-sm overflow-y-auto"
            style={{ maxHeight }}
          >
            {filteredLogs.length === 0 ? (
              <div className="text-center text-white/50 py-8">
                <Terminal className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>Henüz log kaydı bulunmuyor</p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredLogs.map((log) => {
                  const config = logLevelConfig[log.level]
                  const Icon = config.icon
                  
                  return (
                    <div key={log.id} className="group">
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 ${config.color}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-white/50 text-xs">
                              {formatTime(log.timestamp)}
                            </span>
                            <Badge className={`${config.bg} ${config.color} border-0 text-xs`}>
                              {log.level.toUpperCase()}
                            </Badge>
                          </div>
                          
                          <p className="text-white/80 leading-relaxed">
                            {log.message}
                          </p>
                          
                          {log.details && (
                            <details className="mt-2 group-hover:opacity-100 opacity-70 transition-opacity">
                              <summary className="text-white/60 text-xs cursor-pointer hover:text-white/80">
                                Detayları göster
                              </summary>
                              <pre className="mt-2 text-white/60 text-xs bg-black/20 p-2 rounded overflow-x-auto">
                                {log.details}
                              </pre>
                            </details>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  )
}

// Hook for managing logs
export function useLogPanel() {
  const [logs, setLogs] = useState<LogEntry[]>([])

  const addLog = (level: LogEntry['level'], message: string, details?: string) => {
    const newLog: LogEntry = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      level,
      message,
      details
    }
    
    setLogs(prev => [...prev, newLog])
  }

  const clearLogs = () => {
    setLogs([])
  }

  const exportLogs = () => {
    const logText = logs.map(log => 
      `[${log.timestamp.toISOString()}] ${log.level.toUpperCase()}: ${log.message}${log.details ? '\\n' + log.details : ''}`
    ).join('\\n\\n')
    
    const blob = new Blob([logText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `exoplanet-logs-${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return {
    logs,
    addLog,
    clearLogs,
    exportLogs
  }
}