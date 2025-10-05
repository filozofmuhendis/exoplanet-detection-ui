"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Info, Lightbulb, Target, Zap, Brain, Database, TrendingUp, Star, Telescope, Globe, Activity, Orbit, Clock, BookOpen, ExternalLink } from "lucide-react"

export function InfoPanel() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 lg:space-y-8">
      {/* Platform Overview */}
      <Card className="glass-card border-white/20 shadow-2xl rounded-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500">
              <Info className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <span className="leading-tight">Platform Genel Bakış</span>
          </CardTitle>
          <CardDescription className="text-white/70 text-sm sm:text-base leading-relaxed">
            Exoplanet Detection AI platformu hakkında detaylı bilgiler ve gerçek zamanlı sistem metrikleri
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm sm:text-base">Model Doğruluğu</span>
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 text-xs sm:text-sm">
                  %97.3
                </Badge>
              </div>
              <Progress value={97.3} className="h-2 bg-white/10" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm sm:text-base">İşlem Hızı</span>
                <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 text-xs sm:text-sm">
                  %94.8
                </Badge>
              </div>
              <Progress value={94.8} className="h-2 bg-white/10" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="glass p-6 sm:p-8 rounded-xl border border-white/10 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500">
                  <Database className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white mb-2">5,000+</div>
              <div className="text-xs sm:text-sm text-white/70">Tespit Edilen Exoplanet</div>
            </div>

            <div className="glass p-6 sm:p-8 rounded-xl border border-white/10 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                  <Telescope className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white mb-2">15</div>
              <div className="text-xs sm:text-sm text-white/70">Aktif Teleskop</div>
            </div>

            <div className="glass p-6 sm:p-8 rounded-xl border border-white/10 text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white mb-2">24/7</div>
              <div className="text-xs sm:text-sm text-white/70">Sürekli İzleme</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detection Methods */}
      <Card className="glass-card border-white/20 shadow-2xl rounded-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
              <Target className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <span className="leading-tight">Tespit Yöntemleri</span>
          </CardTitle>
          <CardDescription className="text-white/70 text-sm sm:text-base leading-relaxed">
            Exoplanet tespitinde kullanılan başlıca yöntemler ve başarı oranları
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {detectionMethods.map((method, index) => (
              <div key={index} className="glass p-4 sm:p-6 rounded-xl border border-white/10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3 sm:gap-0">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`p-1.5 sm:p-2 rounded-lg bg-gradient-to-r ${method.color} shrink-0`}>
                      <method.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-white text-sm sm:text-base leading-tight">{method.name}</h4>
                      <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{method.description}</p>
                    </div>
                  </div>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 text-xs sm:text-sm shrink-0">
                    %{method.accuracy}
                  </Badge>
                </div>
                <Progress value={method.accuracy} className="h-2 bg-white/10" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interesting Facts */}
      <Card className="glass-card border-white/20 shadow-2xl rounded-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500">
              <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <span className="leading-tight">İlginç Exoplanet Keşifleri</span>
          </CardTitle>
          <CardDescription className="text-white/70 text-sm sm:text-base leading-relaxed">
            Bilim dünyasını şaşırtan önemli exoplanet keşifleri
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {exoplanetFacts.map((fact, index) => (
            <div key={index} className="glass p-4 sm:p-6 rounded-xl border border-white/10">
              <div className="flex items-center gap-4">
                <div className={`p-1.5 sm:p-2 rounded-lg bg-gradient-to-r ${fact.color} shrink-0`}>
                  <fact.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-white text-sm sm:text-base leading-tight">{fact.title}</h4>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{fact.description}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Learning Resources */}
      <Card className="glass-card border-white/20 shadow-2xl rounded-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500">
              <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <span className="leading-tight">Öğrenme Kaynakları</span>
          </CardTitle>
          <CardDescription className="text-white/70 text-sm sm:text-base leading-relaxed">
            Exoplanet tespiti hakkında daha fazla bilgi edinin
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Button className="btn-outline-gradient justify-start h-auto p-3 sm:p-4">
              <div className="flex items-center gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 shrink-0">
                  <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <div className="font-semibold text-white text-sm sm:text-base leading-tight">NASA Exoplanet Archive</div>
                  <div className="text-xs sm:text-sm text-white/60 leading-relaxed">Resmi exoplanet veritabanı</div>
                </div>
              </div>
            </Button>

            <Button className="btn-outline-gradient justify-start h-auto p-3 sm:p-4">
              <div className="flex items-center gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 shrink-0">
                  <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <div className="font-semibold text-white text-sm sm:text-base leading-tight">Kepler Mission</div>
                  <div className="text-xs sm:text-sm text-white/60 leading-relaxed">Kepler teleskopu hakkında</div>
                </div>
              </div>
            </Button>

            <Button className="btn-outline-gradient justify-start h-auto p-3 sm:p-4">
              <div className="flex items-center gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 shrink-0">
                  <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <div className="font-semibold text-white text-sm sm:text-base leading-tight">TESS Mission</div>
                  <div className="text-xs sm:text-sm text-white/60 leading-relaxed">TESS teleskopu verileri</div>
                </div>
              </div>
            </Button>

            <Button className="btn-outline-gradient justify-start h-auto p-3 sm:p-4">
              <div className="flex items-center gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 shrink-0">
                  <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <div className="font-semibold text-white text-sm sm:text-base leading-tight">Exoplanet Exploration</div>
                  <div className="text-xs sm:text-sm text-white/60 leading-relaxed">Eğitim materyalleri</div>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card className="glass-card border-white/20 shadow-2xl rounded-2xl">
        <CardHeader className="pb-6">
          <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
              <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <span className="leading-tight">Sistem Durumu</span>
          </CardTitle>
          <CardDescription className="text-white/70 text-sm sm:text-base leading-relaxed">
            Gerçek zamanlı sistem performans metrikleri
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm sm:text-base">CPU Kullanımı</span>
                <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 text-xs sm:text-sm">
                  %23
                </Badge>
              </div>
              <Progress value={23} className="h-2 bg-white/10" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm sm:text-base">Bellek Kullanımı</span>
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 text-xs sm:text-sm">
                  %67
                </Badge>
              </div>
              <Progress value={67} className="h-2 bg-white/10" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm sm:text-base">GPU Kullanımı</span>
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 text-xs sm:text-sm">
                  %89
                </Badge>
              </div>
              <Progress value={89} className="h-2 bg-white/10" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm sm:text-base">Ağ Trafiği</span>
                <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 text-xs sm:text-sm">
                  %45
                </Badge>
              </div>
              <Progress value={45} className="h-2 bg-white/10" />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div className="flex items-center gap-2 glass px-4 sm:px-6 py-3 rounded-full border border-green-500/30">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-medium text-sm sm:text-base">Sistem Aktif</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const exoplanetFacts = [
  {
    title: "Kepler-452b",
    description: "Dünya&apos;ya en çok benzeyen exoplanet",
    icon: Globe,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "HD 209458 b",
    description: "İlk atmosferi tespit edilen exoplanet",
    icon: Star,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "51 Eridani b",
    description: "Doğrudan görüntülenen genç exoplanet",
    icon: Orbit,
    color: "from-purple-500 to-pink-500"
  }
]

const detectionMethods = [
  {
    name: "Transit Yöntemi",
    description: "Gezegenin yıldızının önünden geçmesi",
    accuracy: 95,
    icon: Target,
    color: "from-green-500 to-emerald-500"
  },
  {
    name: "Radial Hız",
    description: "Yıldızın salınım hareketi",
    accuracy: 88,
    icon: Activity,
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "Doğrudan Görüntüleme",
    description: "Gezegenin direkt fotoğraflanması",
    accuracy: 75,
    icon: Telescope,
    color: "from-purple-500 to-pink-500"
  }
]