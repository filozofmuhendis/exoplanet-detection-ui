'use client';

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Play, Download, BarChart3, Brain, Zap, AlertCircle, CheckCircle, Star } from 'lucide-react';
import { apiService, KOITrainingResponse, KOIPredictionResponse } from '@/lib/api';
import { saveKOIResult } from '@/lib/storage';
import { useRouter } from 'next/navigation';

interface KOIPipelineProps {
  className?: string;
}

interface TrainingResults {
  status: string;
  processing_time: number;
  dataset_info: {
    filename: string;
    shape: [number, number];
    columns: string[];
    label_column: string;
  };
  results: {
    total_models: number;
    best_model: string;
    best_f1_score: number;
    best_accuracy: number;
    all_results: Record<string, {
      accuracy: number;
      f1: number;
      type: string;
      error?: string;
    }>;
    dataset_info: {
      total_samples: number;
      features: number;
      train_samples: number;
      test_samples: number;
    };
  };
}

export function KOIPipeline({ className }: KOIPipelineProps) {
  const router = useRouter();
  
  // Training State
  const [trainingFile, setTrainingFile] = useState<File | null>(null);
  const [labelColumn, setLabelColumn] = useState<string>('label');
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingProgress, setTrainingProgress] = useState<number>(0);
  const [trainingResults, setTrainingResults] = useState<TrainingResults | null>(null);
  const [trainingError, setTrainingError] = useState<string | null>(null);

  // Prediction State
  const [predictionFile, setPredictionFile] = useState<File | null>(null);
  const [selectedModel, setSelectedModel] = useState<string>('RandomForest');
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [predictionResults, setPredictionResults] = useState<KOIPredictionResponse | null>(null);
  const [predictionError, setPredictionError] = useState<string | null>(null);

  // Available models
  const availableModels = [
    'RandomForest',
    'XGBoost',
    'CatBoost',
    'DecisionTree',
    'AdaBoost',
    'LogisticRegression',
    'ResNet'
  ];

  // Handle training file upload
  const handleTrainingFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/csv') {
      setTrainingFile(file);
      setTrainingError(null);
    } else {
      setTrainingError('Lütfen geçerli bir CSV dosyası seçin');
    }
  }, []);

  // Handle prediction file upload
  const handlePredictionFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/csv') {
      setPredictionFile(file);
      setPredictionError(null);
    } else {
      setPredictionError('Lütfen geçerli bir CSV dosyası seçin');
    }
  }, []);

  // Start training pipeline
  const startTraining = useCallback(async () => {
    if (!trainingFile) {
      setTrainingError('Lütfen bir CSV dosyası seçin');
      return;
    }

    setIsTraining(true);
    setTrainingProgress(0);
    setTrainingError(null);
    setTrainingResults(null);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return prev;
        }
        return prev + Math.random() * 10;
      });
    }, 1000);

    try {
      const response = await apiService.trainKOIPipeline(trainingFile, labelColumn);
      
      clearInterval(progressInterval);
      setTrainingProgress(100);

      if (response.success && response.data) {
        setTrainingResults(response.data);
        // Sonucu kaydet ve results sayfasına yönlendir
        const resultId = saveKOIResult(response.data);
        setTimeout(() => {
          router.push('/results');
        }, 2000); // 2 saniye sonra yönlendir
      } else {
        setTrainingError(response.error || 'Eğitim sırasında bir hata oluştu');
      }
    } catch (error) {
      clearInterval(progressInterval);
      setTrainingError(error instanceof Error ? error.message : 'Bilinmeyen hata');
    } finally {
      setIsTraining(false);
    }
  }, [trainingFile, labelColumn]);

  // Start prediction
  const startPrediction = useCallback(async () => {
    if (!predictionFile) {
      setPredictionError('Lütfen bir CSV dosyası seçin');
      return;
    }

    setIsPredicting(true);
    setPredictionError(null);
    setPredictionResults(null);

    try {
      const response = await apiService.predictKOIDataset(predictionFile, selectedModel);
      
      if (response.success && response.data) {
        setPredictionResults(response.data);
        // Sonucu kaydet ve results sayfasına yönlendir
        const resultId = saveKOIResult(response.data);
        setTimeout(() => {
          router.push('/results');
        }, 1500); // 1.5 saniye sonra yönlendir
      } else {
        setPredictionError(response.error || 'Tahmin sırasında bir hata oluştu');
      }
    } catch (error) {
      setPredictionError(error instanceof Error ? error.message : 'Bilinmeyen hata');
    } finally {
      setIsPredicting(false);
    }
  }, [predictionFile, selectedModel]);

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-6 w-6 text-purple-500" />
            KOI Dataset ML Pipeline
          </CardTitle>
          <CardDescription>
            KOI (Kepler Objects of Interest) veri seti ile makine öğrenmesi modellerini eğitin ve karşılaştırın
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="training" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="training" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Model Eğitimi
          </TabsTrigger>
          <TabsTrigger value="prediction" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Tahmin
          </TabsTrigger>
        </TabsList>

        {/* Training Tab */}
        <TabsContent value="training" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dataset Yükleme ve Eğitim</CardTitle>
              <CardDescription>
                KOI dataset CSV dosyanızı yükleyin ve ML pipeline'ını başlatın
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* File Upload */}
              <div className="space-y-2">
                <Label htmlFor="training-file">KOI Dataset (CSV)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="training-file"
                    type="file"
                    accept=".csv"
                    onChange={handleTrainingFileChange}
                    disabled={isTraining}
                  />
                  <Upload className="h-4 w-4 text-gray-500" />
                </div>
                {trainingFile && (
                  <div className="text-sm text-gray-600">
                    Seçilen dosya: {trainingFile.name} ({formatFileSize(trainingFile.size)})
                  </div>
                )}
              </div>

              {/* Label Column */}
              <div className="space-y-2">
                <Label htmlFor="label-column">Label Column Adı</Label>
                <Input
                  id="label-column"
                  value={labelColumn}
                  onChange={(e) => setLabelColumn(e.target.value)}
                  placeholder="label"
                  disabled={isTraining}
                />
              </div>

              {/* Training Button */}
              <Button
                onClick={startTraining}
                disabled={!trainingFile || isTraining}
                className="w-full"
              >
                {isTraining ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Eğitim Devam Ediyor...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Pipeline'ı Başlat
                  </>
                )}
              </Button>

              {/* Training Progress */}
              {isTraining && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Eğitim İlerlemesi</span>
                    <span>{Math.round(trainingProgress)}%</span>
                  </div>
                  <Progress value={trainingProgress} className="w-full" />
                </div>
              )}

              {/* Training Error */}
              {trainingError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <span className="text-red-700">{trainingError}</span>
                </div>
              )}

              {/* Training Results */}
              {trainingResults && (
                <div className="space-y-4 p-4 bg-green-50 border border-green-200 rounded-md">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <h3 className="font-semibold text-green-800">Eğitim Tamamlandı!</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">İşlem Süresi</p>
                      <p className="font-semibold">{trainingResults.processing_time.toFixed(2)}s</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">En İyi Model</p>
                      <Badge variant="secondary">{trainingResults.results.best_model}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">En İyi F1 Score</p>
                      <p className="font-semibold">{(trainingResults.results.best_f1_score * 100).toFixed(2)}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">En İyi Accuracy</p>
                      <p className="font-semibold">{(trainingResults.results.best_accuracy * 100).toFixed(2)}%</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-2">Dataset Bilgileri</p>
                    <div className="text-sm space-y-1">
                      <p>Toplam Örnek: {trainingResults.results.dataset_info.total_samples}</p>
                      <p>Özellik Sayısı: {trainingResults.results.dataset_info.features}</p>
                      <p>Eğitim Seti: {trainingResults.results.dataset_info.train_samples}</p>
                      <p>Test Seti: {trainingResults.results.dataset_info.test_samples}</p>
                    </div>
                  </div>

                  {/* Model Results Table */}
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Model Sonuçları</p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-2">Model</th>
                            <th className="text-left p-2">Tip</th>
                            <th className="text-left p-2">Accuracy</th>
                            <th className="text-left p-2">F1 Score</th>
                          </tr>
                        </thead>
                        <tbody>
                          {Object.entries(trainingResults.results.all_results).map(([model, result]) => (
                            <tr key={model} className="border-b">
                              <td className="p-2 font-medium">{model}</td>
                              <td className="p-2">
                                <Badge variant={result.type === 'ML' ? 'default' : 'secondary'}>
                                  {result.type}
                                </Badge>
                              </td>
                              <td className="p-2">
                                {result.error ? (
                                  <span className="text-red-500">Error</span>
                                ) : (
                                  `${(result.accuracy * 100).toFixed(2)}%`
                                )}
                              </td>
                              <td className="p-2">
                                {result.error ? (
                                  <span className="text-red-500">Error</span>
                                ) : (
                                  `${(result.f1 * 100).toFixed(2)}%`
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Prediction Tab */}
        <TabsContent value="prediction" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Model ile Tahmin</CardTitle>
              <CardDescription>
                Eğitilmiş modellerle yeni KOI veri seti üzerinde tahmin yapın
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* File Upload */}
              <div className="space-y-2">
                <Label htmlFor="prediction-file">Test Dataset (CSV)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="prediction-file"
                    type="file"
                    accept=".csv"
                    onChange={handlePredictionFileChange}
                    disabled={isPredicting}
                  />
                  <Upload className="h-4 w-4 text-gray-500" />
                </div>
                {predictionFile && (
                  <div className="text-sm text-gray-600">
                    Seçilen dosya: {predictionFile.name} ({formatFileSize(predictionFile.size)})
                  </div>
                )}
              </div>

              {/* Model Selection */}
              <div className="space-y-2">
                <Label>Model Seçimi</Label>
                <Select value={selectedModel} onValueChange={setSelectedModel} disabled={isPredicting}>
                  <SelectTrigger>
                    <SelectValue placeholder="Model seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableModels.map((model) => (
                      <SelectItem key={model} value={model}>
                        {model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Prediction Button */}
              <Button
                onClick={startPrediction}
                disabled={!predictionFile || isPredicting}
                className="w-full"
              >
                {isPredicting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Tahmin Yapılıyor...
                  </>
                ) : (
                  <>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Tahmin Yap
                  </>
                )}
              </Button>

              {/* Prediction Error */}
              {predictionError && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <span className="text-red-700">{predictionError}</span>
                </div>
              )}

              {/* Prediction Results */}
              {predictionResults && (
                <div className="space-y-4 p-4 bg-purple-50 border border-purple-200 rounded-md">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-purple-500" />
                    <h3 className="font-semibold text-purple-800">Tahmin Tamamlandı!</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Kullanılan Model</p>
                      <Badge variant="secondary">{predictionResults.model_used}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Toplam Örnek</p>
                      <p className="font-semibold">{predictionResults.predictions.total_samples}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Tahmin Edilen Exoplanet</p>
                      <p className="font-semibold text-purple-600">{predictionResults.predictions.predicted_exoplanets}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Ortalama Güven Skoru</p>
                      <p className="font-semibold">
                        {predictionResults.predictions.confidence_scores.length > 0 
                          ? (predictionResults.predictions.confidence_scores.reduce((a, b) => a + b, 0) / predictionResults.predictions.confidence_scores.length * 100).toFixed(2) + '%'
                          : 'N/A'
                        }
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-2">Dataset Bilgileri</p>
                    <div className="text-sm space-y-1">
                      <p>Dosya: {predictionResults.dataset_info.filename}</p>
                      <p>Boyut: {predictionResults.dataset_info.shape[0]} x {predictionResults.dataset_info.shape[1]}</p>
                      <p>Columnlar: {predictionResults.dataset_info.columns.length}</p>
                    </div>
                  </div>

                  {predictionResults.message && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                      <p className="text-yellow-800">{predictionResults.message}</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}