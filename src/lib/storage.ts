/**
 * Session Storage Utility
 * Prediction sonuçlarını ve analiz verilerini geçici olarak saklar
 */

export interface StoredPredictionResult {
  id: string;
  timestamp: string;
  type: 'k2' | 'koi' | 'single';
  model_used: string;
  processing_time: number;
  dataset_info?: {
    filename: string;
    shape: [number, number];
    columns: string[];
  };
  predictions?: {
    total_samples: number;
    predicted_exoplanets: number;
    confidence_scores: number[];
  };
  training_results?: {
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
  };
  additional_analysis?: {
    mean_flux?: number;
    std_flux?: number;
    data_points?: number;
    normalized_range?: number[];
    model_confidence?: number;
    fuzzy_analysis?: {
      flux_variation: number;
      transit_depth: number;
      fuzzy_score: number;
    };
  };
}

class StorageService {
  private readonly STORAGE_KEY = 'exoplanet_results';
  private readonly MAX_RESULTS = 10; // Son 10 sonucu sakla

  // Sonuç kaydet
  saveResult(result: Omit<StoredPredictionResult, 'id' | 'timestamp'>): string {
    const id = this.generateId();
    const timestamp = new Date().toISOString();
    
    const storedResult: StoredPredictionResult = {
      id,
      timestamp,
      ...result
    };

    const existingResults = this.getAllResults();
    const updatedResults = [storedResult, ...existingResults].slice(0, this.MAX_RESULTS);
    
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedResults));
    return id;
  }

  // Tüm sonuçları getir
  getAllResults(): StoredPredictionResult[] {
    try {
      const stored = sessionStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading results from storage:', error);
      return [];
    }
  }

  // Son sonucu getir
  getLatestResult(): StoredPredictionResult | null {
    const results = this.getAllResults();
    return results.length > 0 ? results[0] : null;
  }

  // ID ile sonuç getir
  getResultById(id: string): StoredPredictionResult | null {
    const results = this.getAllResults();
    return results.find(result => result.id === id) || null;
  }

  // Belirli tip sonuçları getir
  getResultsByType(type: 'k2' | 'koi' | 'single'): StoredPredictionResult[] {
    return this.getAllResults().filter(result => result.type === type);
  }

  // Sonuç sil
  deleteResult(id: string): boolean {
    const results = this.getAllResults();
    const filteredResults = results.filter(result => result.id !== id);
    
    if (filteredResults.length !== results.length) {
      sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredResults));
      return true;
    }
    return false;
  }

  // Tüm sonuçları temizle
  clearAllResults(): void {
    sessionStorage.removeItem(this.STORAGE_KEY);
  }

  // Sonuçları export et
  exportResults(): string {
    const results = this.getAllResults();
    return JSON.stringify(results, null, 2);
  }

  // ID generator
  private generateId(): string {
    return `result_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Storage durumunu kontrol et
  isStorageAvailable(): boolean {
    try {
      const test = '__storage_test__';
      sessionStorage.setItem(test, test);
      sessionStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  // Storage boyutunu hesapla (KB)
  getStorageSize(): number {
    try {
      const data = sessionStorage.getItem(this.STORAGE_KEY);
      return data ? new Blob([data]).size / 1024 : 0;
    } catch {
      return 0;
    }
  }
}

// Export singleton instance
export const storageService = new StorageService();

// Utility functions
export const saveK2Result = (data: { model_used?: string; processing_time?: number; dataset_info?: unknown; predictions?: unknown; results?: unknown }) => {
  return storageService.saveResult({
    type: 'k2',
    model_used: data.model_used || 'Unknown',
    processing_time: data.processing_time || 0,
    dataset_info: data.dataset_info as { filename: string; shape: [number, number]; columns: string[]; } | undefined,
    predictions: data.predictions as { total_samples: number; predicted_exoplanets: number; confidence_scores: number[]; } | undefined,
    training_results: data.results as { total_models: number; best_model: string; best_f1_score: number; best_accuracy: number; all_results: Record<string, { accuracy: number; f1: number; type: string; error?: string; }>; } | undefined
  });
};

export const saveKOIResult = (data: { model_used?: string; processing_time?: number; dataset_info?: unknown; predictions?: unknown; results?: unknown }) => {
  return storageService.saveResult({
    type: 'koi',
    model_used: data.model_used || 'Unknown',
    processing_time: data.processing_time || 0,
    dataset_info: data.dataset_info as { filename: string; shape: [number, number]; columns: string[]; } | undefined,
    predictions: data.predictions as { total_samples: number; predicted_exoplanets: number; confidence_scores: number[]; } | undefined,
    training_results: data.results as { total_models: number; best_model: string; best_f1_score: number; best_accuracy: number; all_results: Record<string, { accuracy: number; f1: number; type: string; error?: string; }>; } | undefined
  });
};

export const saveSingleResult = (data: { model_used?: string; processing_time?: number; additional_analysis?: unknown }) => {
  return storageService.saveResult({
    type: 'single',
    model_used: data.model_used || 'Unknown',
    processing_time: data.processing_time || 0,
    additional_analysis: data.additional_analysis as { mean_flux?: number; std_flux?: number; data_points?: number; normalized_range?: number[]; model_confidence?: number; fuzzy_analysis?: { flux_variation: number; transit_depth: number; fuzzy_score: number; }; } | undefined
  });
};

export default storageService;