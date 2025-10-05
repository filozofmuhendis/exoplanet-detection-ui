"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, CheckCircle, AlertCircle, Download, Database, Zap, Activity, Target, Brain } from "lucide-react"
import { apiService, BatchPredictionResponse, KOIPredictionResponse, K2PredictionResponse } from "@/lib/api"

interface DatasetInfo {
  name: string
  size: string
  rows: number
  columns: number
  format: string
}

const sampleDatasets = [
  {
    name: "Kepler Light Curves",
    description: "Kepler misyonundan elde edilen ışık eğrisi verileri",
    size: "2.3 GB",
    rows: 150000,
    columns: 12
  },
  {
    name: "TESS Sector 1-26",
    description: "TESS teleskopu verilerinin ilk 26 sektörü",
    size: "1.8 GB", 
    rows: 120000,
    columns: 10
  },
  {
    name: "Simulated Transits",
    description: "Yapay olarak oluşturulmuş transit sinyalleri",
    size: "450 MB",
    rows: 50000,
    columns: 8
  }
]

interface FileInfo {
  name: string
  size: number
  type: string
  lastModified: number
}

interface UploadedFile extends FileInfo {
  id: string
  status: 'uploading' | 'completed' | 'error' | 'analyzing'
  progress: number
  data?: Record<string, unknown>[]
  predictionResults?: BatchPredictionResponse | KOIPredictionResponse | K2PredictionResponse
  error?: string
}

export function DataUpload() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const [datasetType, setDatasetType] = useState<'KOI' | 'K2' | ''>('')

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const processFileWithAPI = useCallback(async (file: File, fileId: string) => {
    try {
      console.log('=== PROCESSING FILE START ===');
      console.log('File:', file.name, 'Size:', file.size);
      console.log('Dataset Type:', datasetType);
      
      // Veri seti türü kontrolü
      if (!datasetType) {
        console.error('Dataset type not selected!');
        throw new Error('Lütfen veri seti türünü seçin (KOI veya K2)')
      }
      
      console.log('Dataset type validation passed:', datasetType);
      
      // Update status to analyzing
      setFiles(prev => prev.map(f => 
        f.id === fileId 
          ? { ...f, status: 'analyzing' as const, progress: 50 }
          : f
      ))

      console.log('Status updated to analyzing');

      // Read file content for validation
      const text = await file.text()
      const lines = text.split('\n').filter(line => line.trim())
      
      console.log('File read successfully, lines:', lines.length);
      
      if (lines.length < 2) {
        throw new Error('CSV dosyası en az 2 satır içermelidir (başlık + veri)')
      }
      
      const headers = lines[0].split(',')
      console.log('CSV headers:', headers);
      
      // Check for required columns based on dataset type
      let hasRequiredColumns = false;
      let requiredColumnsInfo = '';
      
      if (datasetType === 'KOI') {
        // KOI dataset için gerekli sütunları kontrol et
        const koiColumns = ['flux_', 'mean_flux', 'min_flux', 'max_flux', 'std_flux', 'kepid'];
        hasRequiredColumns = koiColumns.some(col => 
          headers.some(header => header.trim().toLowerCase().includes(col.toLowerCase()))
        );
        requiredColumnsInfo = 'KOI dataset için gerekli sütunlar: flux_ (flux_0, flux_1, ...), mean_flux, min_flux, max_flux, std_flux, kepid';
        console.log('KOI required columns check:', hasRequiredColumns);
        console.log('Available headers:', headers);
      } else if (datasetType === 'K2') {
        // K2 dataset için gerekli sütunları kontrol et
        const k2Columns = ['pdcsap_flux', 'sap_flux', 'time', 'epic_id'];
        hasRequiredColumns = k2Columns.some(col => 
          headers.some(header => header.trim().toLowerCase().includes(col.toLowerCase()))
        );
        requiredColumnsInfo = 'K2 dataset için gerekli sütunlar: pdcsap_flux, sap_flux, time, epic_id';
        console.log('K2 required columns check:', hasRequiredColumns);
        console.log('Available headers:', headers);
      }
      
      if (!hasRequiredColumns) {
        console.error('Required columns not found for', datasetType);
        console.error('Available columns:', headers);
        throw new Error(`${datasetType} veri seti için gerekli sütunlar bulunamadı.\n\n${requiredColumnsInfo}\n\nMevcut sütunlar: ${headers.join(', ')}`)
      }
      
      // Convert to array of objects for display
      const data = lines.slice(1).map(line => {
        const values = line.split(',')
        const obj: Record<string, unknown> = {}
        headers.forEach((header, index) => {
          obj[header.trim()] = values[index]?.trim()
        })
        return obj
      })

      console.log('Parsed data rows:', data.length);

      // Veri seti türüne göre uygun API endpoint'ini çağır
      let apiResult;
      if (datasetType === 'KOI') {
        console.log('=== CALLING KOI API ===');
        apiResult = await apiService.predictKOIDataset(file, 'RandomForest')
      } else if (datasetType === 'K2') {
        console.log('=== CALLING K2 API ===');
        apiResult = await apiService.predictK2Dataset(file, 'RandomForest')
      } else {
        throw new Error('Geçersiz veri seti türü')
      }
      
      console.log('=== API RESULT ===', apiResult);
      
      if (apiResult.success && apiResult.data) {
        const predictionResults = apiResult.data
        console.log('API Success! Results:', predictionResults);
        
        // Generate mock data from API results
        const mockData = generateMockDataFromResults(predictionResults)
        console.log('Generated mock data:', mockData.length, 'items');

        // Save results to localStorage for results page
        const resultToSave = {
          id: `${datasetType.toLowerCase()}-${Date.now()}`,
          type: datasetType.toLowerCase(),
          timestamp: new Date().toISOString(),
          model_used: 'RandomForest',
          processing_time: ('processing_time' in predictionResults) ? predictionResults.processing_time : 0,
          predictions: predictionResults,
          filename: file.name
        }

        // Get existing results from localStorage
        const existingResults = JSON.parse(localStorage.getItem('prediction-results') || '[]')
        existingResults.push(resultToSave)
        localStorage.setItem('prediction-results', JSON.stringify(existingResults))
        console.log('Results saved to localStorage');

        // Update file with results
        setFiles(prev => prev.map(f => 
          f.id === fileId 
            ? { 
                ...f, 
                status: 'completed' as const, 
                progress: 100, 
                data: mockData,
                predictionResults: predictionResults
              }
            : f
        ))
        
        console.log('=== FILE PROCESSING COMPLETED SUCCESSFULLY ===');
      } else {
        console.error('API Error:', apiResult.error);
        throw new Error(apiResult.error || 'API çağrısı başarısız oldu')
      }
    } catch (error) {
      console.error('=== FILE PROCESSING FAILED ===', error)
      const errorMessage = error instanceof Error ? error.message : 'Bilinmeyen hata oluştu'
      
      setFiles(prev => prev.map(f => 
        f.id === fileId 
          ? { 
              ...f, 
              status: 'error' as const, 
              progress: 0,
              error: errorMessage
            }
          : f
      ))
    }
  }, [datasetType])

  const handleFiles = useCallback((fileList: File[]) => {
    const newFiles: UploadedFile[] = Array.from(fileList).map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
      status: 'uploading',
      progress: 0
    }))

    setFiles(prev => [...prev, ...newFiles])

    // Process each file
    newFiles.forEach(fileInfo => {
      const originalFile = Array.from(fileList).find(f => f.name === fileInfo.name)
      if (originalFile) {
        processFileWithAPI(originalFile, fileInfo.id)
      }
    })
  }, [processFileWithAPI])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const droppedFiles = Array.from(e.dataTransfer.files).filter(file => file.type === 'text/csv' || file.name.endsWith('.csv'))
    if (droppedFiles.length > 0) {
      handleFiles(droppedFiles)
    }
  }, [handleFiles])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (selectedFiles) {
      handleFiles(Array.from(selectedFiles))
    }
  }, [handleFiles])

  const generateMockDataFromResults = (results: BatchPredictionResponse | KOIPredictionResponse | K2PredictionResponse) => {
    // For BatchPredictionResponse
    if ('results' in results && Array.isArray(results.results)) {
      return Array.from({ length: Math.min(results.results.length, 1000) }, (_, i) => ({
        id: i + 1,
        flux: Math.random() * 1000 + 500,
        time: i * 0.1,
        prediction: results.results[i]?.prediction || 0
      }))
    }
    
    // For KOI/K2 PredictionResponse
    if ('predictions' in results && results.predictions) {
      const totalSamples = results.predictions.total_samples || 100
      return Array.from({ length: Math.min(totalSamples, 1000) }, (_, i) => ({
        id: i + 1,
        flux: Math.random() * 1000 + 500,
        time: i * 0.1,
        prediction: Math.random() > 0.5 ? 1 : 0 // Random prediction for mock data
      }))
    }
    
    // Fallback
    return Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      flux: Math.random() * 1000 + 500,
      time: i * 0.1,
      prediction: 0
    }))
  }

  const removeFile = useCallback((fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
  }, [])

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const completedFiles = files.filter(f => f.status === 'completed')
  const uploadingFiles = files.filter(f => f.status === 'uploading' || f.status === 'analyzing')
  const errorFiles = files.filter(f => f.status === 'error')
  const totalDataPoints = completedFiles.reduce((sum, file) => sum + (file.data?.length || 0), 0)

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Analysis Settings */}
      <Card className="bg-slate-900/60 backdrop-blur-xl border-slate-700/50 shadow-2xl rounded-xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500">
              <Brain className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <span className="leading-tight">Analiz Ayarları</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Dataset Type Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Veri Seti Türü
            </label>
            <select
              value={datasetType}
              onChange={(e) => setDatasetType(e.target.value as 'KOI' | 'K2' | '')}
              className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">Veri seti türünü seçin</option>
              <option value="KOI">KOI Dataset - Kepler Objects of Interest</option>
              <option value="K2">K2 Dataset - K2 Mission Data</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* File Upload */}
      <Card className="bg-slate-900/60 backdrop-blur-xl border-slate-700/50 shadow-2xl rounded-xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500">
              <Upload className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <span className="leading-tight">Veri Yükleme</span>
          </CardTitle>
          <CardDescription className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Exoplanet tespiti için ışık eğrisi verilerini yükleyin (CSV formatı desteklenir)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`relative border-2 border-dashed rounded-2xl p-6 sm:p-8 lg:p-12 text-center transition-all duration-300 ${
              isDragOver 
                ? 'border-cyan-400 bg-cyan-400/10 scale-105' 
                : 'border-slate-600/50 bg-slate-800/30 hover:border-slate-500/70 hover:bg-slate-800/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center gap-4 sm:gap-6">
              <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-slate-600/50">
                <Upload className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-white/80" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-semibold text-white leading-tight">
                  CSV dosyalarını buraya sürükleyin veya seçin
                </h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  CSV formatı desteklenir • Maksimum 100MB
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Button 
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-medium flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto"
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  <FileText className="h-4 w-4" />
                  <span className="truncate">CSV Dosyası Seç</span>
                </Button>
              </div>
            </div>

            <input
              id="file-input"
              type="file"
              multiple
              accept=".csv"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </CardContent>
      </Card>

      {/* Upload Progress */}
      {uploadingFiles.length > 0 && (
        <Card className="bg-slate-900/60 backdrop-blur-xl border-slate-700/50 shadow-2xl rounded-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500">
                <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <span className="leading-tight">Yükleme Durumu</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {uploadingFiles.map((file) => (
              <div key={file.id} className="bg-slate-800/50 p-3 sm:p-4 rounded-xl border border-slate-700/50">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-3 sm:gap-0">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-slate-300 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-white text-sm sm:text-base truncate">{file.name}</p>
                      <p className="text-xs sm:text-sm text-slate-400">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 text-xs sm:text-sm shrink-0">
                    {Math.round(file.progress)}%
                  </Badge>
                </div>
                <Progress 
                  value={file.progress} 
                  className="h-2 bg-slate-700/50 rounded-full overflow-hidden"
                />
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Completed Files */}
      {completedFiles.length > 0 && (
        <Card className="bg-slate-900/60 backdrop-blur-xl border-slate-700/50 shadow-2xl rounded-xl">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
              <div className="flex-1">
                <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <span className="leading-tight">Yüklenen Dosyalar</span>
                </CardTitle>
                <CardDescription className="text-slate-300 mt-2 text-sm sm:text-base leading-relaxed">
                  {completedFiles.length} dosya başarıyla yüklendi
                </CardDescription>
              </div>
              <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-medium flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto">
                <Download className="h-4 w-4" />
                <span className="truncate">Tümünü İndir</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {completedFiles.map((file) => (
              <div key={file.id} className="bg-slate-800/50 p-3 sm:p-4 rounded-xl border border-slate-700/50">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 shrink-0">
                      <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-green-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-white text-sm sm:text-base truncate">{file.name}</p>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {formatFileSize(file.size)} • {file.data?.length.toLocaleString()} veri noktası
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs sm:text-sm justify-center">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      <span>Hazır</span>
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="text-slate-300 border-slate-600/50 hover:bg-red-500/20 hover:border-red-500/30 hover:text-red-400 text-xs sm:text-sm px-3 sm:px-4 py-2"
                    >
                      Kaldır
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Error Files */}
      {errorFiles.length > 0 && (
        <Card className="bg-slate-900/60 backdrop-blur-xl border-slate-700/50 shadow-2xl rounded-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-red-500 to-orange-500">
                <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <span className="leading-tight">Hatalı Dosyalar</span>
            </CardTitle>
            <CardDescription className="text-slate-300 mt-2 text-sm sm:text-base leading-relaxed">
              {errorFiles.length} dosyada hata oluştu
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {errorFiles.map((file) => (
              <div key={file.id} className="bg-slate-800/50 p-3 sm:p-4 rounded-xl border border-red-500/30">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 shrink-0">
                      <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-white text-sm sm:text-base truncate">{file.name}</p>
                      <p className="text-xs sm:text-sm text-red-400 leading-relaxed">
                        {file.error || 'Bilinmeyen hata'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs sm:text-sm justify-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      <span>Hata</span>
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="text-slate-300 border-slate-600/50 hover:bg-red-500/20 hover:border-red-500/30 hover:text-red-400 text-xs sm:text-sm px-3 sm:px-4 py-2"
                    >
                      Kaldır
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Data Summary */}
      {completedFiles.length > 0 && (
        <Card className="bg-slate-900/60 backdrop-blur-xl border-slate-700/50 shadow-2xl rounded-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500">
                <Target className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <span className="leading-tight">Veri Özeti</span>
            </CardTitle>
            <CardDescription className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Yüklenen verilerin genel istatistikleri
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-slate-800/50 p-4 sm:p-6 rounded-xl border border-slate-700/50 text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                    <Database className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">{completedFiles.length}</div>
                <div className="text-xs sm:text-sm text-slate-400">Toplam Dosya</div>
              </div>

              <div className="bg-slate-800/50 p-4 sm:p-6 rounded-xl border border-slate-700/50 text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                    <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">{totalDataPoints.toLocaleString()}</div>
                <div className="text-xs sm:text-sm text-slate-400">Veri Noktası</div>
              </div>

              <div className="bg-slate-800/50 p-4 sm:p-6 rounded-xl border border-slate-700/50 text-center sm:col-span-2 lg:col-span-1">
                <div className="flex items-center justify-center mb-3">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                    <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">
                  {completedFiles.reduce((sum, file) => sum + file.size, 0) > 0 
                    ? formatFileSize(completedFiles.reduce((sum, file) => sum + file.size, 0))
                    : '0 MB'
                  }
                </div>
                <div className="text-xs sm:text-sm text-slate-400">Toplam Boyut</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}