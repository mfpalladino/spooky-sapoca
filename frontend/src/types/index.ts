export interface TransformRequest {
  image: string; // base64
  prompt: string;
}

export interface TransformResponse {
  transformedImage: string; // base64
  success: boolean;
  error?: string;
}

export interface AppState {
  currentStep: 'capture' | 'transform' | 'result';
  originalImage: string | null;
  transformedImage: string | null;
  isLoading: boolean;
}
