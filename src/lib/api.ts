/**
 * API Service Layer
 * Frontend ile backend arasındaki tüm API çağrılarını yönetir
 */

const API_BASE_URL = 'http://localhost:8000';

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface HealthResponse {
  status: string;
  models_loaded: number;
  pipeline_ready: boolean;
}

export interface ModelInfo {
  name: string;
  type: string;
  loaded: boolean;
}

export interface ModelsResponse {
  available_models: Record<string, ModelInfo>;
}

export interface PredictionRequest {
  data: {
    flux_values: number[];
    time_values?: number[];
    metadata?: Record<string, unknown>;
  };
  model_type?: string;
  use_fuzzy?: boolean;
  use_ppo?: boolean;
}

export interface PredictionResponse {
  prediction: number;
  confidence: number;
  probabilities: number[];
  model_used: string;
  processing_time: number;
  additional_analysis?: Record<string, unknown>;
}

export interface BatchPredictionResponse {
  total_predictions: number;
  successful_predictions: number;
  failed_predictions: number;
  accuracy?: number;
  results: Array<{
    row_index: number;
    prediction: number;
    confidence: number;
    probabilities: number[];
    additional_analysis?: Record<string, unknown>;
  }>;
  errors?: Array<{
    row_index: number;
    error: string;
  }>;
}

// K2 Pipeline Types
export interface K2TrainingRequest {
  file: File;
  label_col?: string;
}

export interface K2TrainingResponse {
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

export interface K2PredictionRequest {
  file: File;
  model_name?: string;
}

export interface K2PredictionResponse {
  status: string;
  model_used: string;
  dataset_info: {
    filename: string;
    shape: [number, number];
    columns: string[];
  };
  predictions: {
    total_samples: number;
    predicted_exoplanets: number;
    confidence_scores: number[];
  };
  message?: string;
}

// KOI Pipeline Types
export interface KOITrainingRequest {
  file: File;
  label_col?: string;
}

export interface KOITrainingResponse {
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

export interface KOIPredictionRequest {
  file: File;
  model_name?: string;
}

export interface KOIPredictionResponse {
  status: string;
  model_used: string;
  dataset_info: {
    filename: string;
    shape: [number, number];
    columns: string[];
  };
  predictions: {
    total_samples: number;
    predicted_exoplanets: number;
    confidence_scores: number[];
  };
  message?: string;
}

// API Service Class
class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Health Check
  async checkHealth(): Promise<ApiResponse<HealthResponse>> {
    return this.makeRequest<HealthResponse>('/health');
  }

  // Get Available Models
  async getModels(): Promise<ApiResponse<ModelsResponse>> {
    return this.makeRequest<ModelsResponse>('/models');
  }

  // Single Prediction
  async predictSingle(request: PredictionRequest): Promise<ApiResponse<PredictionResponse>> {
    return this.makeRequest<PredictionResponse>('/predict/single', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  // Batch Prediction
  async predictBatch(
    file: File,
    modelType: string = 'cnn',
    useFuzzy: boolean = false
  ): Promise<ApiResponse<BatchPredictionResponse>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('model_type', modelType);
      formData.append('use_fuzzy', useFuzzy.toString());

      console.log('Sending batch prediction request:', {
        fileName: file.name,
        fileSize: file.size,
        modelType,
        useFuzzy
      });

      const response = await fetch(`${this.baseUrl}/predict/batch`, {
        method: 'POST',
        body: formData,
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('API Response data:', data);
      
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('Batch prediction failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Upload and Process CSV File
  async uploadFile(file: File): Promise<ApiResponse<{ message: string; filename: string }>> {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${this.baseUrl}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('File upload failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Generate sample data for testing
  generateSampleLightCurve(length: number = 3197): number[] {
    const data: number[] = [];
    for (let i = 0; i < length; i++) {
      let flux = 1.0 + (Math.random() - 0.5) * 0.02; // Base flux with noise
      
      // Add transit-like dips at specific intervals
      const transitPositions = [length * 0.2, length * 0.5, length * 0.8];
      for (const pos of transitPositions) {
        if (Math.abs(i - pos) < 20) {
          const transitDepth = 0.02; // 2% transit depth
          const distance = Math.abs(i - pos);
          const transitFactor = Math.exp(-(distance * distance) / (2 * 10 * 10));
          flux -= transitDepth * transitFactor;
        }
      }
      
      data.push(flux);
    }
    return data;
  }

  // K2 Pipeline Methods
  async trainK2Pipeline(
    file: File,
    labelCol: string = 'label'
  ): Promise<ApiResponse<K2TrainingResponse>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('label_col', labelCol);

      const response = await fetch(`${this.baseUrl}/k2/train-pipeline`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('K2 training failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async predictK2Dataset(
    file: File,
    modelName: string = 'RandomForest'
  ): Promise<ApiResponse<K2PredictionResponse>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('model_name', modelName);

      const response = await fetch(`${this.baseUrl}/k2/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('K2 prediction failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // KOI Pipeline Methods
  async trainKOIPipeline(
    file: File,
    labelCol: string = 'label'
  ): Promise<ApiResponse<KOITrainingResponse>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('label_col', labelCol);

      const response = await fetch(`${this.baseUrl}/koi/train-pipeline`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('KOI training failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async predictKOIDataset(
    file: File,
    modelName: string = 'RandomForest'
  ): Promise<ApiResponse<KOIPredictionResponse>> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('model_name', modelName);

      const response = await fetch(`${this.baseUrl}/koi/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('KOI prediction failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

// Export singleton instance
export const apiService = new ApiService();

// Export utility functions
export const createSamplePredictionRequest = (
  fluxValues?: number[],
  modelType: string = 'cnn',
  useFuzzy: boolean = false
): PredictionRequest => {
  return {
    data: {
      flux_values: fluxValues || apiService.generateSampleLightCurve(),
      time_values: Array.from({ length: fluxValues?.length || 3197 }, (_, i) => i),
      metadata: {
        source: 'frontend_test',
        timestamp: new Date().toISOString(),
      },
    },
    model_type: modelType,
    use_fuzzy: useFuzzy,
    use_ppo: false,
  };
};

export default apiService;